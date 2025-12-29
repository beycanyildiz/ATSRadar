import { v2 as cloudinary, UploadApiResponse } from "cloudinary";

/**
 * Cloudinary SDK for file storage operations
 * Used for storing CVs and other documents securely
 */

// Configure Cloudinary
// Cloudinary yapılandırmasını kontrol et
if (!process.env.CLOUDINARY_CLOUD_NAME || !process.env.CLOUDINARY_API_KEY || !process.env.CLOUDINARY_API_SECRET) {
    console.warn("Cloudinary yapılandırması eksik. Lütfen .env dosyanıza CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY ve CLOUDINARY_API_SECRET ekleyin.");
}

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME || process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || "",
    api_key: process.env.CLOUDINARY_API_KEY || "",
    api_secret: process.env.CLOUDINARY_API_SECRET || "",
});

interface UploadResult {
    success: boolean;
    url?: string;
    publicId?: string;
    error?: string;
}

/**
 * Upload a PDF file to Cloudinary
 */
export async function uploadFile(
    fileBuffer: Buffer,
    fileName: string,
    userId: string,
    contentType: string = "application/pdf"
): Promise<UploadResult> {
    try {
        const timestamp = Date.now();
        // Tüm .pdf uzantılarını kaldır (dosya adında birden fazla olabilir)
        const sanitizedFileName = fileName.replace(/\.pdf$/gi, "").replace(/[^a-zA-Z0-9.-]/g, "_");
        // Public ID'de tekrar olmaması için userId'yi temizliyoruz
        const cleanUserId = userId.replace(/atsradar\/cvs\//g, '').replace(/^atsradar\/cvs\//, '');
        // Public ID - raw dosyalar için .pdf uzantısı OLMALI
        const publicId = `atsradar/cvs/${cleanUserId}/${timestamp}_${sanitizedFileName}.pdf`;

        // Convert buffer to base64 data URI
        const base64File = `data:${contentType};base64,${fileBuffer.toString("base64")}`;

        // Upload to Cloudinary
        const result: UploadApiResponse = await new Promise((resolve, reject) => {
            cloudinary.uploader.upload(
                base64File,
                {
                    public_id: publicId,
                    resource_type: "raw", // For non-image files like PDFs
                    // folder parametresini kaldırdık çünkü public_id zaten folder içeriyor
                    tags: ["cv", `user_${userId}`],
                    context: {
                        userId: userId,
                        originalName: fileName,
                        uploadedAt: new Date().toISOString(),
                    },
                    // Invalidate cache to ensure fresh delivery
                    invalidate: true,
                },
                (error, result) => {
                    if (error) reject(error);
                    else resolve(result as UploadApiResponse);
                }
            );
        });

        return {
            success: true,
            url: result.secure_url,
            publicId: result.public_id,
        };
    } catch (error) {
        console.error("Cloudinary upload error:", error);
        return {
            success: false,
            error: error instanceof Error ? error.message : "Upload failed",
        };
    }
}

/**
 * Upload an image file to Cloudinary (for profile photos)
 */
export async function uploadImage(
    imageBuffer: Buffer,
    userId: string,
    fileName: string = "profile"
): Promise<UploadResult> {
    try {
        const timestamp = Date.now();
        const sanitizedFileName = fileName.replace(/[^a-zA-Z0-9.-]/g, "_");
        const publicId = `atsradar/profiles/${userId}/${timestamp}_${sanitizedFileName}`;

        // Convert buffer to base64 data URI
        const base64Image = `data:image/jpeg;base64,${imageBuffer.toString("base64")}`;

        // Upload to Cloudinary
        const result: UploadApiResponse = await new Promise((resolve, reject) => {
            cloudinary.uploader.upload(
                base64Image,
                {
                    public_id: publicId,
                    resource_type: "image",
                    tags: ["profile", `user_${userId}`],
                    context: {
                        userId: userId,
                        uploadedAt: new Date().toISOString(),
                    },
                    transformation: [
                        { width: 500, height: 500, crop: "fill", gravity: "face" },
                        { quality: "auto", fetch_format: "auto" },
                    ],
                    invalidate: true,
                },
                (error, result) => {
                    if (error) reject(error);
                    else resolve(result as UploadApiResponse);
                }
            );
        });

        return {
            success: true,
            url: result.secure_url,
            publicId: result.public_id,
        };
    } catch (error) {
        console.error("Cloudinary image upload error:", error);
        return {
            success: false,
            error: error instanceof Error ? error.message : "Image upload failed",
        };
    }
}

/**
 * Delete a file from Cloudinary
 */
export async function deleteFile(publicId: string): Promise<boolean> {
    try {
        await cloudinary.uploader.destroy(publicId, { resource_type: "raw" });
        return true;
    } catch (error) {
        console.error("Error deleting file:", error);
        return false;
    }
}

/**
 * Get a signed URL for temporary access (more secure option)
 * Note: For PDFs, you might want to use Cloudinary's private/authenticated delivery
 */
export function getSignedUrl(
    publicId: string,
    expiresInMinutes: number = 60
): string {
    const expirationTime = Math.floor(Date.now() / 1000) + expiresInMinutes * 60;

    try {
        // Try with "upload" type first (for new uploads)
        return cloudinary.url(publicId, {
            resource_type: "raw",
            sign_url: true,
            type: "upload",
            expires_at: expirationTime,
        });
    } catch (error) {
        console.warn("Failed to generate signed URL with upload type, trying authenticated:", error);
        try {
            // Fallback to "authenticated" type (for old uploads)
            return cloudinary.url(publicId, {
                resource_type: "raw",
                sign_url: true,
                type: "authenticated",
                expires_at: expirationTime,
            });
        } catch (error2) {
            console.warn("Failed to generate signed URL with authenticated type, using regular URL:", error2);
            // Last resort: return regular secure URL without signing
            return cloudinary.url(publicId, {
                resource_type: "raw",
                secure: true,
            });
        }
    }
}

/**
 * Check if a file exists
 */
export async function fileExists(publicId: string): Promise<boolean> {
    try {
        const result = await cloudinary.api.resource(publicId, { resource_type: "raw" });
        return !!result;
    } catch {
        return false;
    }
}

/**
 * Get file details from Cloudinary
 */
export async function getFileDetails(publicId: string) {
    try {
        return await cloudinary.api.resource(publicId, { resource_type: "raw" });
    } catch (error) {
        console.error("Error getting file details:", error);
        return null;
    }
}

export { cloudinary };
