import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth/auth-options";
import { connectToDatabase } from "@/lib/db/mongoose";
import { User, IUser } from "@/lib/db/models/user.model";
import { chatWithContext } from "@/lib/ai/gemini";
import { withRateLimit } from "@/lib/rate-limit";
import { z } from "zod";

/**
 * Chat message schema
 */
const chatSchema = z.object({
    message: z.string().min(1, "Message cannot be empty").max(1000, "Message too long"),
    history: z
        .array(
            z.object({
                role: z.enum(["user", "model"]),
                parts: z.string(),
            })
        )
        .optional(),
});

/**
 * POST /api/chat
 * Send a message to the AI chatbot
 */
export async function POST(request: NextRequest) {
    try {
        // Verify authentication
        const session = await getServerSession(authOptions);
        if (!session?.user?.id) {
            return NextResponse.json(
                { error: "Authentication required" },
                { status: 401 }
            );
        }

        const userId = session.user.id;

        // Rate limiting
        const rateLimit = await withRateLimit(request, "chat", userId);
        if (!rateLimit.allowed) {
            return rateLimit.response;
        }

        // Validate input
        const body = await request.json();
        const validation = chatSchema.safeParse(body);

        if (!validation.success) {
            return NextResponse.json(
                {
                    error: "Validation failed",
                    details: validation.error.flatten().fieldErrors,
                },
                { status: 400 }
            );
        }

        const { message, history = [] } = validation.data;

        // Get user profile for context
        await connectToDatabase();
        const user = await User.findById(userId);

        if (!user) {
            return NextResponse.json(
                { error: "User not found" },
                { status: 404 }
            );
        }

        // Build context from user profile
        const profileContext = buildProfileContext(user);

        // Get AI response
        try {
            const response = await chatWithContext(message, profileContext, history);

            return NextResponse.json({
                success: true,
                data: {
                    message: response,
                    timestamp: new Date().toISOString(),
                },
            });
        } catch (aiError) {
            console.error("AI chat error:", aiError);
            return NextResponse.json(
                {
                    error: "Failed to get response from AI",
                    fallback:
                        "I apologize, but I'm having trouble processing your request right now. Please try again in a moment.",
                },
                { status: 500 }
            );
        }
    } catch (error) {
        console.error("Chat error:", error);
        return NextResponse.json(
            { error: "An error occurred while processing your message" },
            { status: 500 }
        );
    }
}

/**
 * Build profile context string for the AI
 */
function buildProfileContext(user: IUser): string {
    const parts: string[] = [];

    parts.push(`User Name: ${user.name}`);

    if (user.targetIndustry) {
        parts.push(`Target Industry: ${user.targetIndustry}`);
    }

    if (user.experienceLevel) {
        parts.push(`Experience Level: ${user.experienceLevel}`);
    }

    if (user.dreamCompany) {
        parts.push(`Dream Company: ${user.dreamCompany}`);
    }

    const profile = user.profile;

    if (profile) {
        if (profile.title) {
            parts.push(`Current/Target Role: ${profile.title}`);
        }

        if (profile.skills && profile.skills.length > 0) {
            parts.push(`Skills: ${profile.skills.join(", ")}`);
        }

        if (profile.experience && profile.experience.length > 0) {
            const yearsExp = profile.experience.length;
            parts.push(`Work Experience: ${yearsExp} positions`);

            const companies = profile.experience
                .slice(0, 3)
                .map((e) => e.company)
                .filter(Boolean);
            if (companies.length > 0) {
                parts.push(`Recent Companies: ${companies.join(", ")}`);
            }
        }

        if (profile.education && profile.education.length > 0) {
            const edu = profile.education[0];
            parts.push(`Education: ${edu.degree} in ${edu.field} from ${edu.institution}`);
        }

        if (profile.certifications && profile.certifications.length > 0) {
            parts.push(`Certifications: ${profile.certifications.join(", ")}`);
        }
    }

    return parts.join("\n");
}


