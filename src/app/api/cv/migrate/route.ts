import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth/auth-options";
import { connectToDatabase } from "@/lib/db/mongoose";
import { User } from "@/lib/db/models/user.model";
import { cloudinary, getSignedUrl } from "@/lib/storage/cloudinary";

/**
 * POST /api/cv/migrate
 * Migrate existing authenticated CVs to upload type
 */
export async function POST(request: NextRequest) {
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

        if (!user || !user.masterCvPublicId) {
            return NextResponse.json(
                { error: "No CV found to migrate" },
                { status: 404 }
            );
        }

        const publicId = user.masterCvPublicId;

        try {
            // Get the resource details
            const resource = await cloudinary.api.resource(publicId, {
                resource_type: "raw",
            });

            // If it's already type "upload", no migration needed
            if (resource.type === "upload") {
                const newUrl = getSignedUrl(publicId, 120);
                return NextResponse.json({
                    success: true,
                    message: "CV is already using the correct type",
                    url: newUrl,
                });
            }

            // For authenticated type, we need to change the delivery type
            // This is done by re-uploading with the same public_id but different type
            const authenticatedUrl = cloudinary.url(publicId, {
                resource_type: "raw",
                type: "authenticated",
                sign_url: true,
            });

            // Download the file
            const response = await fetch(authenticatedUrl);
            if (!response.ok) {
                throw new Error("Failed to download existing CV");
            }

            const arrayBuffer = await response.arrayBuffer();
            const buffer = Buffer.from(arrayBuffer);
            const base64File = `data:application/pdf;base64,${buffer.toString("base64")}`;

            // Re-upload with correct type
            const result = await new Promise((resolve, reject) => {
                cloudinary.uploader.upload(
                    base64File,
                    {
                        public_id: publicId,
                        resource_type: "raw",
                        type: "upload",
                        overwrite: true,
                        invalidate: true,
                    },
                    (error: any, result: any) => {
                        if (error) reject(error);
                        else resolve(result);
                    }
                );
            });

            // Generate new signed URL
            const newUrl = getSignedUrl(publicId, 120);

            // Update user record
            await User.findByIdAndUpdate(session.user.id, {
                $set: {
                    masterCvUrl: (result as any).secure_url,
                },
            });

            return NextResponse.json({
                success: true,
                message: "CV migrated successfully",
                url: newUrl,
            });
        } catch (error) {
            console.error("Migration error:", error);
            return NextResponse.json(
                {
                    error: "Failed to migrate CV",
                    details: error instanceof Error ? error.message : "Unknown error",
                },
                { status: 500 }
            );
        }
    } catch (error) {
        console.error("CV migration error:", error);
        return NextResponse.json(
            { error: "An error occurred while migrating your CV" },
            { status: 500 }
        );
    }
}
