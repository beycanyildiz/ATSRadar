"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Sparkles,
    Upload,
    CheckCircle,
    Loader2,
    FileText,
    User,
    Briefcase,
    GraduationCap,
    Code,
    ArrowRight,
    Wand2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FileUpload } from "@/components/file-upload";

interface ExtractedProfile {
    fullName: string;
    title: string;
    skills: string[];
    experience: { company: string; role: string }[];
    education: { institution: string; degree: string }[];
}

export default function OnboardingPage() {
    const router = useRouter();
    const { update } = useSession();
    const [step, setStep] = useState<"upload" | "processing" | "preview" | "complete">("upload");
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [isUploading, setIsUploading] = useState(false);
    const [extractedProfile, setExtractedProfile] = useState<ExtractedProfile | null>(null);
    const [error, setError] = useState<string | null>(null);

    const handleFileSelect = (file: File) => {
        setSelectedFile(file);
        setError(null);
    };

    const handleUpload = async () => {
        if (!selectedFile) return;

        setIsUploading(true);
        setStep("processing");
        setError(null);

        try {
            const formData = new FormData();
            formData.append("cv", selectedFile);
            formData.append("isOnboarding", "true");

            const response = await fetch("/api/cv/upload", {
                method: "POST",
                body: formData,
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Upload failed");
            }

            setExtractedProfile(data.data.profile);
            setStep("preview");

            // Update session
            await update({ onboardingCompleted: true });
        } catch (err) {
            setError(err instanceof Error ? err.message : "An error occurred");
            setStep("upload");
        } finally {
            setIsUploading(false);
        }
    };

    const handleComplete = () => {
        setStep("complete");
        setTimeout(() => {
            router.push("/dashboard");
            router.refresh();
        }, 2000);
    };

    const handleSkip = async () => {
        try {
            await update({ onboardingCompleted: true });
            router.push("/dashboard");
            router.refresh();
        } catch (err) {
            router.push("/dashboard");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-4 relative">
            {/* Background */}
            <div className="absolute inset-0 hero-gradient pointer-events-none" />
            <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-2xl relative z-10"
            >
                {/* Logo */}
                <div className="flex items-center justify-center gap-2 mb-8">
                    <div className="p-2 rounded-lg bg-gradient-to-r from-primary to-purple-500">
                        <Sparkles className="h-5 w-5 text-white" />
                    </div>
                    <span className="font-bold text-xl">ATS Radar</span>
                </div>

                <AnimatePresence mode="wait">
                    {/* Upload Step */}
                    {step === "upload" && (
                        <motion.div
                            key="upload"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                        >
                            <Card variant="glass">
                                <CardHeader className="text-center">
                                    <div className="mx-auto p-4 rounded-2xl bg-gradient-to-r from-primary/20 to-purple-500/20 w-fit mb-4">
                                        <Wand2 className="h-8 w-8 text-primary" />
                                    </div>
                                    <CardTitle className="text-2xl">
                                        Let's Create Your <span className="gradient-text">Magic Profile</span>
                                    </CardTitle>
                                    <CardDescription className="text-base max-w-md mx-auto">
                                        Upload your CV and our AI will automatically extract your skills,
                                        experience, and education to create your profile.
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    {error && (
                                        <motion.div
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: "auto" }}
                                            className="mb-4 p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-sm"
                                        >
                                            {error}
                                        </motion.div>
                                    )}

                                    <FileUpload
                                        onFileSelect={handleFileSelect}
                                        error={error || undefined}
                                        className="mb-6"
                                    />

                                    {selectedFile && (
                                        <div className="flex flex-col sm:flex-row gap-4">
                                            <Button
                                                variant="gradient"
                                                className="flex-1"
                                                onClick={handleUpload}
                                                disabled={isUploading}
                                            >
                                                {isUploading ? (
                                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                                ) : (
                                                    <Sparkles className="mr-2 h-4 w-4" />
                                                )}
                                                Analyze & Extract
                                            </Button>
                                        </div>
                                    )}

                                    <div className="mt-6 text-center">
                                        <button
                                            onClick={handleSkip}
                                            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                                        >
                                            Skip for now, I'll upload later
                                        </button>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    )}

                    {/* Processing Step */}
                    {step === "processing" && (
                        <motion.div
                            key="processing"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                        >
                            <Card variant="glass" className="text-center py-12">
                                <CardContent>
                                    <div className="relative inline-block mb-6">
                                        <div className="p-6 rounded-full bg-gradient-to-r from-primary/20 to-purple-500/20">
                                            <Loader2 className="h-12 w-12 text-primary animate-spin" />
                                        </div>
                                        <motion.div
                                            className="absolute inset-0 rounded-full border-4 border-primary/30"
                                            animate={{ scale: [1, 1.2, 1], opacity: [1, 0, 1] }}
                                            transition={{ duration: 2, repeat: Infinity }}
                                        />
                                    </div>
                                    <h2 className="text-xl font-semibold mb-2">
                                        AI is Reading Your CV...
                                    </h2>
                                    <p className="text-muted-foreground max-w-sm mx-auto">
                                        Our AI is extracting your skills, experience, and education.
                                        This usually takes 5-10 seconds.
                                    </p>

                                    <div className="mt-8 flex flex-wrap justify-center gap-3">
                                        {["Parsing document", "Extracting skills", "Identifying experience"].map(
                                            (text, i) => (
                                                <motion.span
                                                    key={text}
                                                    className="px-3 py-1 rounded-full bg-muted text-sm"
                                                    initial={{ opacity: 0 }}
                                                    animate={{ opacity: 1 }}
                                                    transition={{ delay: i * 0.5 }}
                                                >
                                                    {text}...
                                                </motion.span>
                                            )
                                        )}
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    )}

                    {/* Preview Step */}
                    {step === "preview" && extractedProfile && (
                        <motion.div
                            key="preview"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                        >
                            <Card variant="glass">
                                <CardHeader className="text-center">
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        transition={{ type: "spring" }}
                                        className="mx-auto p-4 rounded-full bg-emerald-500/20 w-fit mb-4"
                                    >
                                        <CheckCircle className="h-8 w-8 text-emerald-500" />
                                    </motion.div>
                                    <CardTitle className="text-2xl">
                                        Profile Created <span className="gradient-text">Successfully!</span>
                                    </CardTitle>
                                    <CardDescription>
                                        Here's what we extracted from your CV. You can edit this later in Settings.
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-6">
                                        {/* Name & Title */}
                                        <div className="p-4 rounded-xl bg-muted/50">
                                            <div className="flex items-center gap-3 mb-2">
                                                <User className="h-5 w-5 text-primary" />
                                                <span className="font-medium">Basic Info</span>
                                            </div>
                                            <p className="text-lg font-semibold">
                                                {extractedProfile.fullName || "Your Name"}
                                            </p>
                                            <p className="text-muted-foreground">
                                                {extractedProfile.title || "Your Title"}
                                            </p>
                                        </div>

                                        {/* Skills */}
                                        {extractedProfile.skills?.length > 0 && (
                                            <div className="p-4 rounded-xl bg-muted/50">
                                                <div className="flex items-center gap-3 mb-3">
                                                    <Code className="h-5 w-5 text-primary" />
                                                    <span className="font-medium">
                                                        Skills ({extractedProfile.skills.length})
                                                    </span>
                                                </div>
                                                <div className="flex flex-wrap gap-2">
                                                    {extractedProfile.skills.slice(0, 10).map((skill, i) => (
                                                        <span
                                                            key={i}
                                                            className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium"
                                                        >
                                                            {skill}
                                                        </span>
                                                    ))}
                                                    {extractedProfile.skills.length > 10 && (
                                                        <span className="px-3 py-1 rounded-full bg-muted text-muted-foreground text-sm">
                                                            +{extractedProfile.skills.length - 10} more
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                        )}

                                        {/* Experience */}
                                        {extractedProfile.experience?.length > 0 && (
                                            <div className="p-4 rounded-xl bg-muted/50">
                                                <div className="flex items-center gap-3 mb-3">
                                                    <Briefcase className="h-5 w-5 text-primary" />
                                                    <span className="font-medium">
                                                        Experience ({extractedProfile.experience.length})
                                                    </span>
                                                </div>
                                                <div className="space-y-2">
                                                    {extractedProfile.experience.slice(0, 3).map((exp, i) => (
                                                        <div key={i} className="flex items-start gap-2">
                                                            <div className="h-2 w-2 rounded-full bg-primary mt-2" />
                                                            <div>
                                                                <p className="font-medium">{exp.role}</p>
                                                                <p className="text-sm text-muted-foreground">
                                                                    {exp.company}
                                                                </p>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        {/* Education */}
                                        {extractedProfile.education?.length > 0 && (
                                            <div className="p-4 rounded-xl bg-muted/50">
                                                <div className="flex items-center gap-3 mb-3">
                                                    <GraduationCap className="h-5 w-5 text-primary" />
                                                    <span className="font-medium">Education</span>
                                                </div>
                                                <div className="space-y-2">
                                                    {extractedProfile.education.slice(0, 2).map((edu, i) => (
                                                        <div key={i} className="flex items-start gap-2">
                                                            <div className="h-2 w-2 rounded-full bg-primary mt-2" />
                                                            <div>
                                                                <p className="font-medium">{edu.degree}</p>
                                                                <p className="text-sm text-muted-foreground">
                                                                    {edu.institution}
                                                                </p>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    <Button
                                        variant="gradient"
                                        className="w-full mt-6"
                                        onClick={handleComplete}
                                    >
                                        Continue to Dashboard
                                        <ArrowRight className="ml-2 h-4 w-4" />
                                    </Button>
                                </CardContent>
                            </Card>
                        </motion.div>
                    )}

                    {/* Complete Step */}
                    {step === "complete" && (
                        <motion.div
                            key="complete"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="text-center py-12"
                        >
                            <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ type: "spring", delay: 0.2 }}
                                className="inline-block p-6 rounded-full bg-gradient-to-r from-primary/20 to-purple-500/20 mb-6"
                            >
                                <Sparkles className="h-12 w-12 text-primary" />
                            </motion.div>
                            <h2 className="text-2xl font-bold mb-2">You're All Set! 🎉</h2>
                            <p className="text-muted-foreground">
                                Redirecting you to your dashboard...
                            </p>
                            <Loader2 className="h-6 w-6 animate-spin mx-auto mt-4 text-primary" />
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>
        </div>
    );
}


