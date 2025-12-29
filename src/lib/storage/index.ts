/**
 * Storage Provider Abstraction
 * 
 * This file provides a unified interface for file storage operations.
 * Currently using Cloudinary as the storage provider.
 */

// Export Cloudinary storage functions
export {
    uploadFile,
    deleteFile,
    getSignedUrl,
    fileExists,
    getFileDetails,
} from "./cloudinary";

// Re-export the cloudinary instance for advanced usage
export { cloudinary } from "./cloudinary";
