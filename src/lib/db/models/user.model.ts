import mongoose, { Schema, Document, Model } from "mongoose";

// ===========================================
// User Profile Interface (Extracted from CV)
// ===========================================
export interface IUserProfile {
    fullName: string;
    title: string;
    email: string;
    phone?: string;
    location?: string;
    linkedIn?: string;
    github?: string;
    portfolio?: string;
    summary?: string;
    skills: string[];
    experience: {
        company: string;
        role: string;
        duration: string;
        description: string;
    }[];
    education: {
        institution: string;
        degree: string;
        field: string;
        year: string;
    }[];
    projects: {
        name: string;
        description: string;
        technologies: string[];
        link?: string;
    }[];
    certifications: string[];
    languages: string[];
}

// ===========================================
// User Document Interface
// ===========================================
export interface IUser extends Document {
    _id: mongoose.Types.ObjectId;
    email: string;
    password?: string; // Optional for OAuth users
    name: string;
    image?: string;
    emailVerified?: Date;

    // Onboarding Data
    targetIndustry?: string;
    experienceLevel?: "junior" | "mid" | "senior" | "lead" | "executive";
    dreamCompany?: string;
    onboardingCompleted: boolean;

    // CV Profile (AI-extracted)
    profile?: IUserProfile;
    profileImage?: string; // Profile photo extracted from CV
    masterCvUrl?: string;
    masterCvPublicId?: string;
    masterCvUploadedAt?: Date;

    // OAuth Providers
    providers: {
        google?: {
            id: string;
            accessToken?: string;
        };
    };

    // Legal Consent (GDPR/KVKK Compliance)
    legalConsent: {
        termsAccepted: boolean;
        termsAcceptedAt?: Date;
        privacyPolicyAccepted: boolean;
        privacyPolicyAcceptedAt?: Date;
        marketingOptIn: boolean;
        marketingOptInAt?: Date;
        ipAddress?: string;
        userAgent?: string;
    };

    // Usage & Limits
    dailyScansCount: number;
    lastScanDate?: Date;
    totalScansUsed: number;

    createdAt: Date;
    updatedAt: Date;
}

const UserProfileSchema = new Schema<IUserProfile>(
    {
        fullName: { type: String, default: "" },
        title: { type: String, default: "" },
        email: { type: String, default: "" },
        phone: { type: String },
        location: { type: String },
        linkedIn: { type: String },
        github: { type: String },
        portfolio: { type: String },
        summary: { type: String },
        skills: [{ type: String }],
        experience: [
            {
                company: String,
                role: String,
                duration: String,
                description: String,
            },
        ],
        education: [
            {
                institution: String,
                degree: String,
                field: String,
                year: String,
            },
        ],
        projects: [
            {
                name: String,
                description: String,
                technologies: [String],
                link: String,
            },
        ],
        certifications: [{ type: String }],
        languages: [{ type: String }],
    },
    { _id: false }
);

const UserSchema = new Schema<IUser>(
    {
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },
        password: { type: String, select: false }, // Exclude from queries by default
        name: { type: String, required: true },
        image: { type: String },
        emailVerified: { type: Date },

        // Onboarding
        targetIndustry: { type: String },
        experienceLevel: {
            type: String,
            enum: ["junior", "mid", "senior", "lead", "executive"],
        },
        dreamCompany: { type: String },
        onboardingCompleted: { type: Boolean, default: false },

        // Profile
        profile: UserProfileSchema,
        profileImage: { type: String }, // Profile photo extracted from CV
        masterCvUrl: { type: String },
        masterCvPublicId: { type: String }, // For creating signed URLs
        masterCvUploadedAt: { type: Date },

        // OAuth
        providers: {
            google: {
                id: String,
                accessToken: String,
            },
        },

        // Legal Consent (GDPR/KVKK Compliance)
        legalConsent: {
            termsAccepted: { type: Boolean, default: false },
            termsAcceptedAt: { type: Date },
            privacyPolicyAccepted: { type: Boolean, default: false },
            privacyPolicyAcceptedAt: { type: Date },
            marketingOptIn: { type: Boolean, default: false },
            marketingOptInAt: { type: Date },
            ipAddress: { type: String },
            userAgent: { type: String },
        },

        // Usage
        dailyScansCount: { type: Number, default: 0 },
        lastScanDate: { type: Date },
        totalScansUsed: { type: Number, default: 0 },
    },
    {
        timestamps: true,
        toJSON: {
            virtuals: true,
            transform: (_, ret) => {
                delete ret.password;
                return ret;
            },
        },
    }
);

// Index for faster queries
// Not: email için index gerekmez çünkü unique: true zaten otomatik index oluşturur
UserSchema.index({ "providers.google.id": 1 });
UserSchema.index({ createdAt: -1 });

export const User: Model<IUser> =
    mongoose.models?.User || mongoose.model<IUser>("User", UserSchema);

