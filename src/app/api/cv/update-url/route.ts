import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth/auth-options";
import { connectToDatabase } from "@/lib/db/mongoose";
import { User } from "@/lib/db/models/user.model";

/**
 * PATCH /api/cv/update-url
 * Manually update CV URL and Public ID (for fixing Cloudinary issues)
 */
export async function PATCH(request: NextRequest) {
    try {
        const session = await getServerSession(authOptions);
        if (!session?.user?.id) {
            return NextResponse.json(
                { error: "Authentication required" },
                { status: 401 }
            );
        }

        const body = await request.json();
        const { publicId, url } = body;

        if (!publicId || !url) {
            return NextResponse.json(
                { error: "publicId and url are required" },
                { status: 400 }
            );
        }

        await connectToDatabase();

        // Update user's CV info
        const updatedUser = await User.findByIdAndUpdate(
            session.user.id,
            {
                $set: {
                    masterCvPublicId: publicId,
                    masterCvUrl: url,
                    masterCvUploadedAt: new Date(),
                },
            },
            { new: true }
        );

        if (!updatedUser) {
            return NextResponse.json(
                { error: "User not found" },
                { status: 404 }
            );
        }

        return NextResponse.json({
            success: true,
            message: "CV URL updated successfully",
            data: {
                cvUrl: updatedUser.masterCvUrl,
                publicId: updatedUser.masterCvPublicId,
            },
        });
    } catch (error) {
        console.error("CV URL update error:", error);
        return NextResponse.json(
            { error: "An error occurred while updating CV URL" },
            { status: 500 }
        );
    }
}
