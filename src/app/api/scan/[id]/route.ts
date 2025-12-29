import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth/auth-options";
import { connectToDatabase } from "@/lib/db/mongoose";
import { ScanHistory } from "@/lib/db/models/scan.model";

interface RouteParams {
    params: Promise<{ id: string }>;
}

/**
 * GET /api/scan/[id]
 * Get detailed scan results
 */
export async function GET(
    request: NextRequest,
    context: RouteParams
) {
    try {
        const session = await getServerSession(authOptions);
        if (!session?.user?.id) {
            return NextResponse.json(
                { error: "Authentication required" },
                { status: 401 }
            );
        }

        const { id } = await context.params;

        await connectToDatabase();

        const scan = await ScanHistory.findOne({
            _id: id,
            userId: session.user.id,
        }).lean();

        if (!scan) {
            return NextResponse.json(
                { error: "Scan not found" },
                { status: 404 }
            );
        }

        return NextResponse.json({
            success: true,
            data: {
                id: scan._id.toString(),
                jobTitle: scan.jobTitle,
                companyName: scan.companyName,
                jobDescription: scan.jobDescription,
                analysis: scan.analysis,
                createdAt: scan.createdAt,
                savedForLater: scan.savedForLater,
                applied: scan.applied,
                notes: scan.notes,
            },
        });
    } catch (error) {
        console.error("Error fetching scan details:", error);
        return NextResponse.json(
            { error: "Failed to fetch scan details" },
            { status: 500 }
        );
    }
}

/**
 * PATCH /api/scan/[id]
 * Update scan (save, mark applied, add notes)
 */
export async function PATCH(
    request: NextRequest,
    context: RouteParams
) {
    try {
        const session = await getServerSession(authOptions);
        if (!session?.user?.id) {
            return NextResponse.json(
                { error: "Authentication required" },
                { status: 401 }
            );
        }

        const { id } = await context.params;
        const body = await request.json();

        const allowedUpdates = ["savedForLater", "applied", "notes"];
        const updates: Record<string, unknown> = {};

        for (const key of allowedUpdates) {
            if (body[key] !== undefined) {
                updates[key] = body[key];
                if (key === "applied" && body[key] === true) {
                    updates.appliedDate = new Date();
                }
            }
        }

        await connectToDatabase();

        const scan = await ScanHistory.findOneAndUpdate(
            { _id: id, userId: session.user.id },
            { $set: updates },
            { new: true }
        ).lean();

        if (!scan) {
            return NextResponse.json(
                { error: "Scan not found" },
                { status: 404 }
            );
        }

        return NextResponse.json({
            success: true,
            data: {
                id: scan._id.toString(),
                savedForLater: scan.savedForLater,
                applied: scan.applied,
                notes: scan.notes,
            },
        });
    } catch (error) {
        console.error("Error updating scan:", error);
        return NextResponse.json(
            { error: "Failed to update scan" },
            { status: 500 }
        );
    }
}

/**
 * DELETE /api/scan/[id]
 * Delete a scan from history
 */
export async function DELETE(
    request: NextRequest,
    context: RouteParams
) {
    try {
        const session = await getServerSession(authOptions);
        if (!session?.user?.id) {
            return NextResponse.json(
                { error: "Authentication required" },
                { status: 401 }
            );
        }

        const { id } = await context.params;

        await connectToDatabase();

        const result = await ScanHistory.findOneAndDelete({
            _id: id,
            userId: session.user.id,
        });

        if (!result) {
            return NextResponse.json(
                { error: "Scan not found" },
                { status: 404 }
            );
        }

        return NextResponse.json({
            success: true,
            message: "Scan deleted successfully",
        });
    } catch (error) {
        console.error("Error deleting scan:", error);
        return NextResponse.json(
            { error: "Failed to delete scan" },
            { status: 500 }
        );
    }
}
