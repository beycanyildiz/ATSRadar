import mongoose, { Schema, Document, Model } from "mongoose";

// ===========================================
// Scan Analysis Result Interface
// ===========================================
export interface IScanAnalysis {
    overallScore: number;

    // Detailed Scores
    skillsMatchScore: number;
    experienceMatchScore: number;
    keywordMatchScore: number;
    formatScore: number;

    // Keyword Analysis
    matchedKeywords: string[];
    missingKeywords: string[];
    additionalKeywords: string[]; // Keywords in CV not in JD

    // Skills Analysis
    matchedSkills: string[];
    missingSkills: string[];

    // Experience Analysis
    experienceMatch: {
        required: string;
        current: string;
        isMatch: boolean;
        gap?: string;
    };

    // Suggestions
    suggestions: {
        category: string;
        priority: "high" | "medium" | "low";
        suggestion: string;
        impact: string;
    }[];

    // Strengths
    strengths: string[];

    // ATS Compatibility
    atsCompatibility: {
        score: number;
        issues: string[];
        recommendations: string[];
    };

    // Raw AI Response (for debugging)
    rawResponse?: string;
}

// ===========================================
// Scan History Document Interface
// ===========================================
export interface IScanHistory extends Document {
    _id: mongoose.Types.ObjectId;
    userId: mongoose.Types.ObjectId;

    // Job Details
    jobTitle: string;
    companyName?: string;
    jobDescription: string;
    jobDescriptionHash: string; // For detecting duplicates

    // CV Used
    cvUrl: string;
    cvFileName: string;

    // Analysis Results
    analysis: IScanAnalysis;

    // Metadata
    scanDuration: number; // in milliseconds
    aiModel: string;
    tokensUsed?: number;

    // User Actions
    savedForLater: boolean;
    applied: boolean;
    appliedDate?: Date;
    notes?: string;

    createdAt: Date;
    updatedAt: Date;
}

const ScanAnalysisSchema = new Schema<IScanAnalysis>(
    {
        overallScore: { type: Number, required: true, min: 0, max: 100 },

        skillsMatchScore: { type: Number, min: 0, max: 100 },
        experienceMatchScore: { type: Number, min: 0, max: 100 },
        keywordMatchScore: { type: Number, min: 0, max: 100 },
        formatScore: { type: Number, min: 0, max: 100 },

        matchedKeywords: [{ type: String }],
        missingKeywords: [{ type: String }],
        additionalKeywords: [{ type: String }],

        matchedSkills: [{ type: String }],
        missingSkills: [{ type: String }],

        experienceMatch: {
            required: String,
            current: String,
            isMatch: Boolean,
            gap: String,
        },

        suggestions: [
            {
                category: String,
                priority: { type: String, enum: ["high", "medium", "low"] },
                suggestion: String,
                impact: String,
            },
        ],

        strengths: [{ type: String }],

        atsCompatibility: {
            score: Number,
            issues: [String],
            recommendations: [String],
        },

        rawResponse: { type: String, select: false },
    },
    { _id: false }
);

const ScanHistorySchema = new Schema<IScanHistory>(
    {
        userId: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true,
        },

        jobTitle: { type: String, required: true },
        companyName: { type: String },
        jobDescription: { type: String, required: true },
        jobDescriptionHash: { type: String, required: true },

        cvUrl: { type: String, required: true },
        cvFileName: { type: String, required: true },

        analysis: { type: ScanAnalysisSchema, required: true },

        scanDuration: { type: Number },
        aiModel: { type: String, default: "gemini-pro" },
        tokensUsed: { type: Number },

        savedForLater: { type: Boolean, default: false },
        applied: { type: Boolean, default: false },
        appliedDate: { type: Date },
        notes: { type: String },
    },
    {
        timestamps: true,
    }
);

// Indexes for efficient queries
ScanHistorySchema.index({ userId: 1, createdAt: -1 });
ScanHistorySchema.index({ userId: 1, savedForLater: 1 });
ScanHistorySchema.index({ jobDescriptionHash: 1 });

export const ScanHistory: Model<IScanHistory> =
    mongoose.models?.ScanHistory ||
    mongoose.model<IScanHistory>("ScanHistory", ScanHistorySchema);

