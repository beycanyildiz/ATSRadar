import { GoogleGenerativeAI } from "@google/generative-ai";

/**
 * Extract profile photo from CV PDF using Gemini Vision API
 * This function analyzes the first page of the PDF to find a profile photo
 */
export async function extractProfilePhotoFromPDF(pdfBuffer: Buffer): Promise<{
    success: boolean;
    hasPhoto: boolean;
    photoDescription?: string;
    error?: string;
}> {
    try {
        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey) {
            throw new Error("GEMINI_API_KEY not configured");
        }

        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

        // Convert PDF buffer to base64
        const base64PDF = pdfBuffer.toString("base64");

        const prompt = `Analyze this CV/Resume PDF and determine if it contains a professional profile photo or headshot.
        
        Look specifically for:
        - A professional headshot or profile photo
        - Usually located in the header or top section
        - Clear, professional-looking photo of a person's face
        
        Respond in JSON format:
        {
            "hasPhoto": boolean (true if a clear profile photo is found),
            "confidence": number (0-100, how confident you are),
            "photoDescription": string (brief description of the photo if found, or why no photo was found),
            "location": string (where the photo is located: "top-left", "top-right", "center", etc.)
        }
        
        Only return hasPhoto=true if you find a clear, professional profile photo suitable for a professional profile.`;

        const result = await model.generateContent([
            {
                inlineData: {
                    data: base64PDF,
                    mimeType: "application/pdf",
                },
            },
            prompt,
        ]);

        const response = await result.response;
        const text = response.text();

        // Clean and parse JSON response
        const cleanedText = text
            .replace(/```json\n?/g, "")
            .replace(/```\n?/g, "")
            .trim();

        const analysis = JSON.parse(cleanedText);

        console.log("Profile photo analysis:", analysis);

        return {
            success: true,
            hasPhoto: analysis.hasPhoto && analysis.confidence > 60,
            photoDescription: analysis.photoDescription,
        };
    } catch (error) {
        console.error("Error extracting profile photo from PDF:", error);
        return {
            success: false,
            hasPhoto: false,
            error: error instanceof Error ? error.message : "Unknown error",
        };
    }
}

/**
 * Note: Since Gemini can analyze PDFs directly but cannot extract images from them,
 * we'll use the user's OAuth profile image (from Google) as the profile photo.
 * 
 * This function checks if the CV has a photo and logs it for future reference.
 */
