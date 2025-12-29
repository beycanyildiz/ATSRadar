import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import bcrypt from "bcryptjs";
import { authOptions } from "@/lib/auth/auth-options";
import { connectToDatabase } from "@/lib/db/mongoose";
import { User } from "@/lib/db/models/user.model";
import { withRateLimit } from "@/lib/rate-limit";
import { z } from "zod";

/**
 * Registration Schema with Legal Consent
 */
const registerSchema = z.object({
    email: z.string().email("Invalid email address"),
    password: z
        .string()
        .min(8, "Password must be at least 8 characters")
        .regex(
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
            "Password must contain uppercase, lowercase, and number"
        ),
    name: z.string().min(2, "Name must be at least 2 characters"),
    targetIndustry: z.string().optional(),
    experienceLevel: z
        .enum(["junior", "mid", "senior", "lead", "executive"])
        .optional(),
    dreamCompany: z.string().optional(),
    acceptTerms: z.boolean().refine((val) => val === true, {
        message: "You must accept the Terms of Service and Privacy Policy",
    }),
    turnstileToken: z.string().optional(),
});

/**
 * POST /api/auth/register
 * Create a new user account with GDPR/KVKK consent tracking
 */
export async function POST(request: NextRequest) {
    try {
        // Check if user is already logged in
        const session = await getServerSession(authOptions);
        if (session) {
            return NextResponse.json(
                { error: "Already authenticated" },
                { status: 400 }
            );
        }

        // Rate limiting
        const rateLimit = await withRateLimit(request, "auth");
        if (!rateLimit.allowed) {
            return rateLimit.response;
        }

        const body = await request.json();

        // Validate input
        const validation = registerSchema.safeParse(body);
        if (!validation.success) {
            return NextResponse.json(
                {
                    error: "Validation failed",
                    details: validation.error.flatten().fieldErrors,
                },
                { status: 400 }
            );
        }

        const {
            email,
            password,
            name,
            targetIndustry,
            experienceLevel,
            dreamCompany,
            acceptTerms,
            turnstileToken,
        } = validation.data;

        // Verify terms acceptance (double check)
        if (!acceptTerms) {
            return NextResponse.json(
                { error: "You must accept the Terms of Service and Privacy Policy" },
                { status: 400 }
            );
        }

        // Verify Turnstile token (optional bot protection)
        if (process.env.TURNSTILE_SECRET_KEY && turnstileToken) {
            const turnstileResponse = await verifyTurnstile(turnstileToken);
            if (!turnstileResponse.success) {
                return NextResponse.json(
                    { error: "Bot verification failed. Please try again." },
                    { status: 400 }
                );
            }
        }

        await connectToDatabase();

        // Check if user already exists
        const existingUser = await User.findOne({ email: email.toLowerCase() });
        if (existingUser) {
            return NextResponse.json(
                { error: "An account with this email already exists" },
                { status: 409 }
            );
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 12);

        // Get IP address and User Agent for consent logging
        const ipAddress = getClientIP(request);
        const userAgent = request.headers.get("user-agent") || undefined;
        const consentTimestamp = new Date();

        // Create user with legal consent data
        const user = await User.create({
            email: email.toLowerCase(),
            password: hashedPassword,
            name,
            targetIndustry,
            experienceLevel,
            dreamCompany,
            onboardingCompleted: false,
            // GDPR/KVKK Consent Tracking
            legalConsent: {
                termsAccepted: true,
                termsAcceptedAt: consentTimestamp,
                privacyPolicyAccepted: true,
                privacyPolicyAcceptedAt: consentTimestamp,
                marketingOptIn: false,
                ipAddress: ipAddress,
                userAgent: userAgent,
            },
        });

        return NextResponse.json(
            {
                success: true,
                message: "Account created successfully",
                user: {
                    id: user._id.toString(),
                    email: user.email,
                    name: user.name,
                    onboardingCompleted: user.onboardingCompleted,
                },
            },
            { status: 201 }
        );
    } catch (error) {
        console.error("Registration error:", error);
        return NextResponse.json(
            { error: "An error occurred during registration" },
            { status: 500 }
        );
    }
}

/**
 * Extract client IP address from request
 */
function getClientIP(request: NextRequest): string {
    // Check various headers for the real IP
    const forwardedFor = request.headers.get("x-forwarded-for");
    if (forwardedFor) {
        return forwardedFor.split(",")[0].trim();
    }

    const realIP = request.headers.get("x-real-ip");
    if (realIP) {
        return realIP;
    }

    const cfConnectingIP = request.headers.get("cf-connecting-ip");
    if (cfConnectingIP) {
        return cfConnectingIP;
    }

    return "unknown";
}

/**
 * Verify Cloudflare Turnstile token
 */
async function verifyTurnstile(
    token: string
): Promise<{ success: boolean; error?: string }> {
    try {
        const response = await fetch(
            "https://challenges.cloudflare.com/turnstile/v0/siteverify",
            {
                method: "POST",
                headers: { "Content-Type": "application/x-www-form-urlencoded" },
                body: new URLSearchParams({
                    secret: process.env.TURNSTILE_SECRET_KEY!,
                    response: token,
                }),
            }
        );

        const data = await response.json();
        return { success: data.success };
    } catch (error) {
        console.error("Turnstile verification error:", error);
        return { success: false, error: "Verification failed" };
    }
}

