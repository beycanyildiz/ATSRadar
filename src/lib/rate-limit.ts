import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import { NextRequest, NextResponse } from "next/server";

/**
 * Rate Limiting Configuration using Upstash Redis
 * Prevents API abuse for the free tier
 */

// Initialize Redis client
const redis = new Redis({
    url: process.env.UPSTASH_REDIS_REST_URL!,
    token: process.env.UPSTASH_REDIS_REST_TOKEN!,
});

// Rate limiter configurations
const rateLimiters = {
    // General API rate limit: 100 requests per minute
    api: new Ratelimit({
        redis,
        limiter: Ratelimit.slidingWindow(100, "1 m"),
        analytics: true,
        prefix: "@ATSRadar/api",
    }),

    // Auth endpoints: 10 attempts per 15 minutes (login/register)
    auth: new Ratelimit({
        redis,
        limiter: Ratelimit.slidingWindow(10, "15 m"),
        analytics: true,
        prefix: "@ATSRadar/auth",
    }),

    // CV Scans: 5 per day per user (main cost control)
    scan: new Ratelimit({
        redis,
        limiter: Ratelimit.fixedWindow(
            parseInt(process.env.RATE_LIMIT_MAX_SCANS_PER_DAY || "5"),
            "24 h"
        ),
        analytics: true,
        prefix: "@ATSRadar/scan",
    }),

    // Chatbot messages: 50 per hour
    chat: new Ratelimit({
        redis,
        limiter: Ratelimit.slidingWindow(50, "1 h"),
        analytics: true,
        prefix: "@ATSRadar/chat",
    }),

    // File uploads: Development'ta daha yüksek limit, production'da 10 per hour
    upload: new Ratelimit({
        redis,
        limiter: Ratelimit.slidingWindow(
            process.env.NODE_ENV === "production" ? 10 : 100,
            "1 h"
        ),
        analytics: true,
        prefix: "@ATSRadar/upload",
    }),
};

export type RateLimitType = keyof typeof rateLimiters;

interface RateLimitResult {
    success: boolean;
    limit: number;
    remaining: number;
    reset: number;
}

/**
 * Check rate limit for a specific type and identifier
 */
export async function checkRateLimit(
    type: RateLimitType,
    identifier: string
): Promise<RateLimitResult> {
    const limiter = rateLimiters[type];
    const result = await limiter.limit(identifier);

    return {
        success: result.success,
        limit: result.limit,
        remaining: result.remaining,
        reset: result.reset,
    };
}

/**
 * Get remaining requests for a rate limit type
 */
export async function getRemainingRequests(
    type: RateLimitType,
    identifier: string
): Promise<number> {
    const result = await checkRateLimit(type, identifier);
    return result.remaining;
}

/**
 * Middleware helper to apply rate limiting
 */
export async function withRateLimit(
    request: NextRequest,
    type: RateLimitType,
    identifier?: string
): Promise<{ allowed: boolean; response?: NextResponse }> {
    // Geliştirme ortamında rate limit'i devre dışı bırakabiliriz
    if (process.env.DISABLE_RATE_LIMIT === "true") {
        return { allowed: true };
    }

    // Use IP if no identifier provided
    const ip = request.headers.get("x-forwarded-for") ??
        request.headers.get("x-real-ip") ??
        "anonymous";
    const id = identifier || ip;

    const result = await checkRateLimit(type, id);

    if (!result.success) {
        const retryAfter = Math.ceil((result.reset - Date.now()) / 1000);

        return {
            allowed: false,
            response: NextResponse.json(
                {
                    error: "Too many requests",
                    message: `Rate limit exceeded. Please try again in ${retryAfter} seconds.`,
                    retryAfter,
                    limit: result.limit,
                    type,
                },
                {
                    status: 429,
                    headers: {
                        "Retry-After": String(retryAfter),
                        "X-RateLimit-Limit": String(result.limit),
                        "X-RateLimit-Remaining": "0",
                        "X-RateLimit-Reset": String(result.reset),
                    },
                }
            ),
        };
    }

    return { allowed: true };
}

/**
 * Rate limit headers helper
 */
export function getRateLimitHeaders(result: RateLimitResult): Record<string, string> {
    return {
        "X-RateLimit-Limit": String(result.limit),
        "X-RateLimit-Remaining": String(result.remaining),
        "X-RateLimit-Reset": String(result.reset),
    };
}

export { redis };

