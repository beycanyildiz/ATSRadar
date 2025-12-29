import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth/auth-options";
import { connectToDatabase } from "@/lib/db/mongoose";
import { User } from "@/lib/db/models/user.model";
import { deleteFile } from "@/lib/storage/cloudinary";

/**
 * DELETE /api/cv/delete
 * Delete user's CV from Cloudinary and database
 */
export async function DELETE(request: NextRequest) {
    try {
        const session = await getServerSession(authOptions);
        if (!session?.user?.id) {
            return NextResponse.json(
                { error: "Authentication required" },
                { status: 401 }
            );
        }

        await connectToDatabase();
        const user = await User.findById(session.user.id);

        if (!user) {
            return NextResponse.json(
                { error: "User not found" },
                { status: 404 }
            );
        }

        // Delete from Cloudinary if exists
        if (user.masterCvPublicId) {
            try {
                await deleteFile(user.masterCvPublicId);
            } catch (error) {
                console.error("Error deleting from Cloudinary:", error);
                // Continue even if Cloudinary delete fails
            }
        }

        // Clear CV data from database
        await User.findByIdAndUpdate(session.user.id, {
            $unset: {
                masterCvUrl: "",
                masterCvPublicId: "",
                masterCvUploadedAt: "",
            },
        });

        return NextResponse.json({
            success: true,
            message: "CV deleted successfully",
        });
    } catch (error) {
        console.error("CV deletion error:", error);
        return NextResponse.json(
            { error: "An error occurred while deleting your CV" },
            { status: 500 }
        );
    }
}
