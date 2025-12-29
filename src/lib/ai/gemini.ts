import { GoogleGenerativeAI, GenerativeModel } from "@google/generative-ai";

/**
 * Gemini AI Service
 * Provides methods for CV parsing and ATS analysis
 */

// Initialize Gemini AI with API key
// Note: Make sure GEMINI_API_KEY is set in your .env file
const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
    throw new Error("GEMINI_API_KEY environment variable is not set. Please add it to your .env file.");
}
if (apiKey.length < 20) {
    console.warn("⚠️ GEMINI_API_KEY seems too short. Please check your .env file.");
}
const genAI = new GoogleGenerativeAI(apiKey);

interface GeminiConfig {
    temperature?: number;
    topK?: number;
    topP?: number;
    maxOutputTokens?: number;
}

/**
 * Get a configured Gemini model instance
 */
export function getGeminiModel(
    modelName: string = "gemini-2.0-flash-exp",
    config?: GeminiConfig
): GenerativeModel {
    // CV analizi için 'gemini-2.0-flash-exp' en güncel ve hızlı modeldir
    // Eğer bu çalışmazsa diğer modellere fallback yapılır
    return genAI.getGenerativeModel({
        model: modelName,
        generationConfig: {
            temperature: config?.temperature ?? 0.3,
            topK: config?.topK ?? 40,
            topP: config?.topP ?? 0.95,
            maxOutputTokens: config?.maxOutputTokens ?? 8192,
        },
    });
}

/**
 * CV PARSING PROMPT
 * Extracts structured information from a CV/Resume
 */
export const CV_PARSING_PROMPT = `You are an expert CV/Resume parser. Your task is to extract structured information from the provided CV text.

IMPORTANT RULES:
1. Extract ONLY information that is explicitly present in the CV
2. Do NOT infer or make up any information
3. If a field is not found, use empty string or empty array
4. Be precise with dates, company names, and technologies
5. Normalize skills to their standard names (e.g., "JS" → "JavaScript")

OUTPUT FORMAT (JSON):
{
  "fullName": "string - Full name of the candidate",
  "title": "string - Current or desired job title",
  "email": "string - Contact email",
  "phone": "string - Phone number if available",
  "location": "string - City, Country or remote preference",
  "linkedIn": "string - LinkedIn profile URL",
  "github": "string - GitHub profile URL",
  "portfolio": "string - Personal website or portfolio URL",
  "summary": "string - Professional summary or objective statement",
  "skills": ["array of technical and soft skills"],
  "experience": [
    {
      "company": "Company name",
      "role": "Job title",
      "duration": "Start date - End date",
      "description": "Key responsibilities and achievements"
    }
  ],
  "education": [
    {
      "institution": "University/School name",
      "degree": "Degree type (Bachelor's, Master's, etc.)",
      "field": "Field of study",
      "year": "Graduation year or expected"
    }
  ],
  "projects": [
    {
      "name": "Project name",
      "description": "What the project does",
      "technologies": ["Technologies used"],
      "link": "Project URL if available"
    }
  ],
  "certifications": ["List of certifications"],
  "languages": ["Spoken/written languages with proficiency"]
}

CV TEXT TO PARSE:
`;

/**
 * ATS ANALYSIS PROMPT
 * Compares CV against a job description and provides scoring
 */
export const ATS_ANALYSIS_PROMPT = `You are an expert ATS (Applicant Tracking System) simulator and career advisor. Your task is to analyze how well a candidate's CV matches a job description.

ANALYSIS GUIDELINES:
1. Be thorough but fair in your scoring
2. Consider both explicit and implicit skill requirements
3. Weight technical skills heavily for technical roles
4. Consider transferable skills and relevance
5. Provide actionable, specific suggestions
6. Identify ATS-specific formatting issues

SCORING CRITERIA:
- 90-100: Exceptional match, highly likely to pass ATS and impress recruiters
- 75-89: Strong match, good chances with minor improvements
- 60-74: Moderate match, needs targeted improvements to stand out
- 40-59: Weak match, significant gaps need addressing
- 0-39: Poor match, consider if this role aligns with your background

OUTPUT FORMAT (JSON):
{
  "overallScore": "number 0-100",
  "skillsMatchScore": "number 0-100 - How well technical and soft skills match",
  "experienceMatchScore": "number 0-100 - How well experience level and type match",
  "keywordMatchScore": "number 0-100 - Presence of important keywords from JD",
  "formatScore": "number 0-100 - ATS-friendly formatting assessment",
  
  "matchedKeywords": ["Keywords from JD found in CV"],
  "missingKeywords": ["Important keywords from JD NOT in CV"],
  "additionalKeywords": ["Valuable keywords in CV not required by JD"],
  
  "matchedSkills": ["Skills in both CV and JD"],
  "missingSkills": ["Skills required by JD but missing from CV"],
  
  "experienceMatch": {
    "required": "Experience level required by JD",
    "current": "Candidate's apparent experience level",
    "isMatch": "boolean",
    "gap": "Description of experience gap if any"
  },
  
  "suggestions": [
    {
      "category": "Skills | Experience | Keywords | Format | Education",
      "priority": "high | medium | low",
      "suggestion": "Specific actionable suggestion",
      "impact": "Expected impact of implementing this suggestion"
    }
  ],
  
  "strengths": ["Top 3-5 strengths of this CV for this role"],
  
  "atsCompatibility": {
    "score": "number 0-100",
    "issues": ["List of ATS compatibility issues"],
    "recommendations": ["Specific formatting recommendations"]
  }
}

IMPORTANT: Return ONLY valid JSON, no markdown formatting or explanations.

---
JOB DESCRIPTION:
{jobDescription}

---
CANDIDATE CV:
{cvContent}
`;

/**
 * CHATBOT CONTEXT PROMPT
 * Provides context-aware career assistance
 */
export const CHATBOT_SYSTEM_PROMPT = `You are ATSRadar AI, a friendly and professional career advisor. You have access to the user's profile information and should provide personalized advice.

USER PROFILE:
{userProfile}

GUIDELINES:
1. Be conversational but professional
2. Reference the user's specific skills, experience, and goals when relevant
3. Provide actionable, practical advice
4. Be encouraging but honest about areas for improvement
5. If asked about improving skills, suggest specific resources, projects, or certifications
6. Stay focused on career-related topics
7. Keep responses concise but helpful (aim for 2-3 paragraphs max)
8. Use the user's name occasionally to personalize the conversation

If the user asks something outside career/professional development, politely redirect them to career-related topics.`;

/**
 * Generate CV parsing response
 */
export async function parseCVWithGemini(cvText: string): Promise<string> {
    const prompt = CV_PARSING_PROMPT + cvText;
    
    // Try different model names with fallback mechanism
    const modelNames = ["gemini-2.0-flash-exp", "gemini-1.5-flash-latest", "gemini-1.5-flash", "gemini-1.5-pro", "gemini-pro"];
    
    for (const modelName of modelNames) {
        try {
            const model = getGeminiModel(modelName, { temperature: 0.1 });
            const result = await model.generateContent(prompt);
            const response = result.response;
            console.log(`✅ Successfully used model: ${modelName}`);
            return response.text();
        } catch (error: any) {
            console.warn(`❌ Model ${modelName} failed:`, error.message || error);
            // Continue to next model
            continue;
        }
    }
    
    // If all models fail, throw error
    throw new Error("All Gemini models failed. Please check your API key and model availability.");
}

/**
 * Generate ATS analysis
 */
export async function analyzeATSMatch(
    cvContent: string,
    jobDescription: string
): Promise<string> {
    // Try gemini-2.0-flash-exp first, fallback to other models if needed
    let model;
    try {
        model = getGeminiModel("gemini-2.0-flash-exp", { temperature: 0.2 });
    } catch (error) {
        console.warn("gemini-2.0-flash-exp not available, trying gemini-1.5-flash-latest");
        try {
            model = getGeminiModel("gemini-1.5-flash-latest", { temperature: 0.2 });
        } catch (e) {
            console.warn("gemini-1.5-flash-latest not available, trying gemini-pro");
            model = getGeminiModel("gemini-pro", { temperature: 0.2 });
        }
    }
    const prompt = ATS_ANALYSIS_PROMPT
        .replace("{jobDescription}", jobDescription)
        .replace("{cvContent}", cvContent);

    const result = await model.generateContent(prompt);
    const response = result.response;
    return response.text();
}

/**
 * Chat with context
 */
export async function chatWithContext(
    userMessage: string,
    userProfile: string,
    chatHistory: { role: "user" | "model"; parts: string }[] = []
): Promise<string> {
    // Try gemini-2.0-flash-exp first, fallback to other models if needed
    let model;
    try {
        model = getGeminiModel("gemini-2.0-flash-exp", { temperature: 0.7 });
    } catch (error) {
        console.warn("gemini-2.0-flash-exp not available, trying gemini-1.5-flash-latest");
        try {
            model = getGeminiModel("gemini-1.5-flash-latest", { temperature: 0.7 });
        } catch (e) {
            console.warn("gemini-1.5-flash-latest not available, trying gemini-pro");
            model = getGeminiModel("gemini-pro", { temperature: 0.7 });
        }
    }

    const systemPrompt = CHATBOT_SYSTEM_PROMPT.replace("{userProfile}", userProfile);

    const chat = model.startChat({
        history: [
            { role: "user", parts: [{ text: "System: " + systemPrompt }] },
            { role: "model", parts: [{ text: "Understood. I'm ready to help with career advice!" }] },
            ...chatHistory.map((msg) => ({
                role: msg.role,
                parts: [{ text: msg.parts }],
            })),
        ],
    });

    const result = await chat.sendMessage(userMessage);
    return result.response.text();
}

