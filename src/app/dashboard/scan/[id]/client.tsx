"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";
import { ATSScoreResult } from "@/components/ats-score-result";

interface ScanDetailClientProps {
    scan: {
        jobTitle: string;
        companyName?: string;
        jobDescription: string;
        analysis: {
            overallScore: number;
            skillsMatchScore: number;
            experienceMatchScore: number;
            keywordMatchScore: number;
            formatScore: number;
            matchedKeywords: string[];
            missingKeywords: string[];
            additionalKeywords?: string[];
            suggestions: { category: string; priority: "high" | "medium" | "low"; suggestion: string; impact: string }[];
            strengths: string[];
        };
    };
}

export function ScanDetailClient({ scan }: ScanDetailClientProps) {
    const [showJobDescription, setShowJobDescription] = useState(false);

    return (
        <div className="space-y-8">
            {/* Analiz Sonuçları */}
            <ATSScoreResult
                analysis={scan.analysis}
                jobTitle={scan.jobTitle}
                companyName={scan.companyName}
            />

            {/* İş İlanı Referansı */}
            <div className="p-6 rounded-xl border bg-card/50">
                <button
                    onClick={() => setShowJobDescription(!showJobDescription)}
                    className="w-full flex items-center justify-between"
                >
                    <h3 className="font-semibold">Orijinal İş İlanı</h3>
                    {showJobDescription ? (
                        <ChevronUp className="h-4 w-4" />
                    ) : (
                        <ChevronDown className="h-4 w-4" />
                    )}
                </button>

                {showJobDescription && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        className="mt-4 text-sm text-muted-foreground whitespace-pre-wrap max-h-96 overflow-y-auto"
                    >
                        {scan.jobDescription}
                    </motion.div>
                )}
            </div>
        </div>
    );
}
