import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import crypto from "crypto";
import { authOptions } from "@/lib/auth/auth-options";
import { connectToDatabase } from "@/lib/db/mongoose";
import { User } from "@/lib/db/models/user.model";
import { ScanHistory, IScanAnalysis } from "@/lib/db/models/scan.model";
import { analyzeATSMatch } from "@/lib/ai/gemini";
import { withRateLimit } from "@/lib/rate-limit";
import { checkAndUpdateScanLimit } from "@/lib/auth/server";
import { z } from "zod";

// eslint-disable-next-line @typescript-eslint/no-require-imports
const pdfParse = require("pdf-parse");

/**
 * Scan Request Schema
 */
const scanSchema = z.object({
    jobTitle: z.string().min(1, "Job title is required"),
    companyName: z.string().optional(),
    jobDescription: z.string().min(50, "Job description must be at least 50 characters"),
});

/**
 * POST /api/scan
 * Perform ATS scan comparing CV against job description
 */
export async function POST(request: NextRequest) {
    const startTime = Date.now();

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

        // Check rate limits (Upstash)
        const rateLimit = await withRateLimit(request, "scan", userId);
        if (!rateLimit.allowed) {
            return rateLimit.response;
        }

        // Check daily scan limit (database-based)
        const scanLimit = await checkAndUpdateScanLimit(userId);
        if (!scanLimit.allowed) {
            return NextResponse.json(
                {
                    error: "Daily scan limit reached",
                    message: `You've used all your daily scans. Resets at midnight.`,
                    remaining: 0,
                    resetTime: scanLimit.resetTime,
                },
                { status: 429 }
            );
        }

        // Parse request body
        let body: {
            jobTitle: string;
            companyName?: string;
            jobDescription: string;
            cvContent?: string;
        };
        const contentType = request.headers.get("content-type");

        if (contentType?.includes("multipart/form-data")) {
            const formData = await request.formData();
            body = {
                jobTitle: formData.get("jobTitle") as string,
                companyName: formData.get("companyName") as string,
                jobDescription: formData.get("jobDescription") as string,
            };

            // Handle optional CV file upload for this scan
            const cvFile = formData.get("cv") as File | null;
            if (cvFile) {
                const arrayBuffer = await cvFile.arrayBuffer();
                const buffer = Buffer.from(arrayBuffer);
                const pdfData = await pdfParse(buffer);
                body.cvContent = pdfData.text;
            }
        } else {
            body = await request.json();
        }

        // Validate input
        const validation = scanSchema.safeParse(body);
        if (!validation.success) {
            return NextResponse.json(
                {
                    error: "Validation failed",
                    details: validation.error.flatten().fieldErrors,
                },
                { status: 400 }
            );
        }

        const { jobTitle, companyName, jobDescription } = validation.data;

        // Get user's CV profile
        await connectToDatabase();
        const user = await User.findById(userId);

        if (!user?.profile || !user.masterCvUrl) {
            return NextResponse.json(
                {
                    error: "CV not found",
                    message: "Please upload your CV first",
                    redirectTo: "/onboarding",
                },
                { status: 400 }
            );
        }

        // Convert profile to text for AI analysis
        const cvContent = body.cvContent || profileToText(user.profile);

        // Generate hash for deduplication
        const jobDescriptionHash = crypto
            .createHash("md5")
            .update(jobDescription.toLowerCase().trim())
            .digest("hex");

        // Perform AI analysis
        let analysis: IScanAnalysis;
        try {
            const aiResponse = await analyzeATSMatch(cvContent, jobDescription);

            // Clean and parse response
            let cleanedResponse = aiResponse
                .replace(/```json\n?/g, "")
                .replace(/```\n?/g, "")
                .trim();

            analysis = JSON.parse(cleanedResponse);
        } catch (parseError) {
            console.error("AI analysis error:", parseError);
            return NextResponse.json(
                { error: "Failed to analyze CV against job description" },
                { status: 500 }
            );
        }

        // Save scan to history
        const scanDuration = Date.now() - startTime;
        const scanRecord = await ScanHistory.create({
            userId,
            jobTitle,
            companyName,
            jobDescription,
            jobDescriptionHash,
            cvUrl: user.masterCvUrl,
            cvFileName: "Master CV",
            analysis,
            scanDuration,
            aiModel: "gemini-pro",
        });

        return NextResponse.json({
            success: true,
            data: {
                scanId: scanRecord._id.toString(),
                analysis,
                processingTime: scanDuration,
                remaining: scanLimit.remaining,
            },
        });
    } catch (error) {
        console.error("Scan error:", error);
        return NextResponse.json(
            { error: "An error occurred during analysis" },
            { status: 500 }
        );
    }
}

/**
 * GET /api/scan
 * Get user's scan history
 */
export async function GET(request: NextRequest) {
    try {
        const session = await getServerSession(authOptions);
        if (!session?.user?.id) {
            return NextResponse.json(
                { error: "Authentication required" },
                { status: 401 }
            );
        }

        const url = new URL(request.url);
        const page = parseInt(url.searchParams.get("page") || "1");
        const limit = Math.min(parseInt(url.searchParams.get("limit") || "10"), 50);
        const savedOnly = url.searchParams.get("saved") === "true";

        await connectToDatabase();

        const query: Record<string, unknown> = { userId: session.user.id };
        if (savedOnly) {
            query.savedForLater = true;
        }

        const [scans, total] = await Promise.all([
            ScanHistory.find(query)
                .sort({ createdAt: -1 })
                .skip((page - 1) * limit)
                .limit(limit)
                .lean(),
            ScanHistory.countDocuments(query),
        ]);

        // Get remaining scans for today
        const user = await User.findById(session.user.id);
        const maxScans = parseInt(process.env.RATE_LIMIT_MAX_SCANS_PER_DAY || "5");
        const remaining = Math.max(0, maxScans - (user?.dailyScansCount || 0));

        return NextResponse.json({
            success: true,
            data: {
                scans: scans.map((scan) => ({
                    id: scan._id.toString(),
                    jobTitle: scan.jobTitle,
                    companyName: scan.companyName,
                    score: scan.analysis.overallScore,
                    createdAt: scan.createdAt,
                    savedForLater: scan.savedForLater,
                    applied: scan.applied,
                })),
                pagination: {
                    page,
                    limit,
                    total,
                    totalPages: Math.ceil(total / limit),
                },
                remaining,
            },
        });
    } catch (error) {
        console.error("Error fetching scan history:", error);
        return NextResponse.json(
            { error: "Failed to fetch scan history" },
            { status: 500 }
        );
    }
}

/**
 * Convert user profile to text for AI analysis
 */
function profileToText(profile: {
    fullName?: string;
    title?: string;
    summary?: string;
    skills?: string[];
    experience?: { company: string; role: string; duration: string; description?: string }[];
    education?: { institution: string; degree: string; field: string; year: string }[];
    projects?: { name: string; description: string; technologies?: string[] }[];
    certifications?: string[];
}): string {
    const sections: string[] = [];

    if (profile.fullName) {
        sections.push(`Name: ${profile.fullName}`);
    }
    if (profile.title) {
        sections.push(`Title: ${profile.title}`);
    }
    if (profile.summary) {
        sections.push(`Summary: ${profile.summary}`);
    }

    if (profile.skills && profile.skills.length > 0) {
        sections.push(`Skills: ${profile.skills.join(", ")}`);
    }

    if (profile.experience && profile.experience.length > 0) {
        sections.push("Experience:");
        profile.experience.forEach((exp) => {
            sections.push(`- ${exp.role} at ${exp.company} (${exp.duration})`);
            if (exp.description) {
                sections.push(`  ${exp.description}`);
            }
        });
    }

    if (profile.education && profile.education.length > 0) {
        sections.push("Education:");
        profile.education.forEach((edu) => {
            sections.push(
                `- ${edu.degree} in ${edu.field} from ${edu.institution} (${edu.year})`
            );
        });
    }

    if (profile.projects && profile.projects.length > 0) {
        sections.push("Projects:");
        profile.projects.forEach((proj) => {
            sections.push(`- ${proj.name}: ${proj.description}`);
            if (proj.technologies && proj.technologies.length > 0) {
                sections.push(`  Technologies: ${proj.technologies.join(", ")}`);
            }
        });
    }

    if (profile.certifications && profile.certifications.length > 0) {
        sections.push(`Certifications: ${profile.certifications.join(", ")}`);
    }

    return sections.join("\n");
}


