"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn, getScoreColor, getScoreBackground } from "@/lib/utils";
import {
    CheckCircle,
    XCircle,
    AlertTriangle,
    TrendingUp,
    Target,
    Zap,
    Star,
    ArrowUp,
    ArrowDown,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface ScoreCircleProps {
    score: number;
    size?: "sm" | "md" | "lg" | "xl";
    showLabel?: boolean;
    label?: string;
    className?: string;
}

export function ScoreCircle({
    score,
    size = "lg",
    showLabel = true,
    label = "Match Score",
    className,
}: ScoreCircleProps) {
    const sizes = {
        sm: { container: "w-20 h-20", text: "text-lg", stroke: 4, label: "text-xs" },
        md: { container: "w-28 h-28", text: "text-2xl", stroke: 5, label: "text-sm" },
        lg: { container: "w-40 h-40", text: "text-4xl", stroke: 8, label: "text-base" },
        xl: { container: "w-56 h-56", text: "text-6xl", stroke: 10, label: "text-lg" },
    };

    const sizeConfig = sizes[size];
    const radius = 45;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (score / 100) * circumference;

    const getGradientColors = (s: number) => {
        if (s >= 80) return { start: "#10b981", end: "#059669" }; // Emerald
        if (s >= 60) return { start: "#f59e0b", end: "#d97706" }; // Amber
        if (s >= 40) return { start: "#f97316", end: "#ea580c" }; // Orange
        return { start: "#ef4444", end: "#dc2626" }; // Red
    };

    const colors = getGradientColors(score);

    return (
        <div className={cn("flex flex-col items-center gap-3", className)}>
            <div className={cn("relative", sizeConfig.container)}>
                {/* Background Glow */}
                <motion.div
                    className="absolute inset-0 rounded-full blur-xl opacity-40"
                    style={{
                        background: `radial-gradient(circle, ${colors.start}40 0%, transparent 70%)`,
                    }}
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                />

                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                    {/* Background Circle */}
                    <circle
                        cx="50"
                        cy="50"
                        r={radius}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={sizeConfig.stroke}
                        className="text-muted/20"
                    />

                    {/* Gradient Definition */}
                    <defs>
                        <linearGradient id={`scoreGradient-${score}`} x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor={colors.start} />
                            <stop offset="100%" stopColor={colors.end} />
                        </linearGradient>
                    </defs>

                    {/* Progress Circle */}
                    <motion.circle
                        cx="50"
                        cy="50"
                        r={radius}
                        fill="none"
                        stroke={`url(#scoreGradient-${score})`}
                        strokeWidth={sizeConfig.stroke}
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        initial={{ strokeDashoffset: circumference }}
                        animate={{ strokeDashoffset: offset }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                    />
                </svg>

                {/* Score Number */}
                <motion.div
                    className="absolute inset-0 flex flex-col items-center justify-center"
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5, duration: 0.5 }}
                >
                    <span
                        className={cn("font-bold", sizeConfig.text, getScoreColor(score))}
                    >
                        {score}
                    </span>
                    <span className="text-xs text-muted-foreground">/ 100</span>
                </motion.div>
            </div>
            {showLabel && (
                <motion.span
                    className={cn("font-medium text-muted-foreground", sizeConfig.label)}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                >
                    {label}
                </motion.span>
            )}
        </div>
    );
}

interface DetailedScoresProps {
    skillsScore: number;
    experienceScore: number;
    keywordScore: number;
    formatScore: number;
}

export function DetailedScores({
    skillsScore,
    experienceScore,
    keywordScore,
    formatScore,
}: DetailedScoresProps) {
    const scores = [
        { label: "Skills Match", score: skillsScore, icon: Zap },
        { label: "Experience", score: experienceScore, icon: TrendingUp },
        { label: "Keywords", score: keywordScore, icon: Target },
        { label: "ATS Format", score: formatScore, icon: CheckCircle },
    ];

    return (
        <div className="grid grid-cols-2 gap-4">
            {scores.map((item, index) => (
                <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 * index }}
                >
                    <Card variant="glass" className="p-4">
                        <div className="flex items-center gap-3">
                            <div
                                className={cn(
                                    "p-2 rounded-lg",
                                    item.score >= 70
                                        ? "bg-emerald-500/20 text-emerald-500"
                                        : item.score >= 50
                                            ? "bg-amber-500/20 text-amber-500"
                                            : "bg-red-500/20 text-red-500"
                                )}
                            >
                                <item.icon className="h-5 w-5" />
                            </div>
                            <div className="flex-1">
                                <p className="text-sm text-muted-foreground">{item.label}</p>
                                <div className="flex items-center gap-2">
                                    <span className={cn("font-bold text-lg", getScoreColor(item.score))}>
                                        {item.score}%
                                    </span>
                                </div>
                            </div>
                        </div>
                        {/* Progress Bar */}
                        <div className="mt-3 h-1.5 bg-muted/30 rounded-full overflow-hidden">
                            <motion.div
                                className={cn(
                                    "h-full rounded-full",
                                    item.score >= 70
                                        ? "bg-gradient-to-r from-emerald-500 to-emerald-400"
                                        : item.score >= 50
                                            ? "bg-gradient-to-r from-amber-500 to-amber-400"
                                            : "bg-gradient-to-r from-red-500 to-red-400"
                                )}
                                initial={{ width: 0 }}
                                animate={{ width: `${item.score}%` }}
                                transition={{ delay: 0.3 + 0.1 * index, duration: 0.8 }}
                            />
                        </div>
                    </Card>
                </motion.div>
            ))}
        </div>
    );
}

interface KeywordBadgeProps {
    keyword: string;
    type: "matched" | "missing" | "additional";
}

function KeywordBadge({ keyword, type }: KeywordBadgeProps) {
    const styles = {
        matched: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
        missing: "bg-red-500/10 text-red-500 border-red-500/20",
        additional: "bg-blue-500/10 text-blue-500 border-blue-500/20",
    };

    const icons = {
        matched: CheckCircle,
        missing: XCircle,
        additional: Star,
    };

    const Icon = icons[type];

    return (
        <motion.span
            className={cn(
                "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium border",
                styles[type]
            )}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.05 }}
        >
            <Icon className="h-3.5 w-3.5" />
            {keyword}
        </motion.span>
    );
}

interface KeywordsAnalysisProps {
    matched: string[];
    missing: string[];
    additional?: string[];
}

export function KeywordsAnalysis({
    matched,
    missing,
    additional = [],
}: KeywordsAnalysisProps) {
    return (
        <div className="space-y-6">
            {/* Matched Keywords */}
            <div>
                <div className="flex items-center gap-2 mb-3">
                    <CheckCircle className="h-5 w-5 text-emerald-500" />
                    <h4 className="font-semibold">Matched Keywords ({matched.length})</h4>
                </div>
                <div className="flex flex-wrap gap-2">
                    {matched.slice(0, 12).map((keyword, i) => (
                        <KeywordBadge key={i} keyword={keyword} type="matched" />
                    ))}
                    {matched.length > 12 && (
                        <span className="text-sm text-muted-foreground self-center">
                            +{matched.length - 12} more
                        </span>
                    )}
                </div>
            </div>

            {/* Missing Keywords */}
            <div>
                <div className="flex items-center gap-2 mb-3">
                    <XCircle className="h-5 w-5 text-red-500" />
                    <h4 className="font-semibold">Missing Keywords ({missing.length})</h4>
                </div>
                <div className="flex flex-wrap gap-2">
                    {missing.slice(0, 10).map((keyword, i) => (
                        <KeywordBadge key={i} keyword={keyword} type="missing" />
                    ))}
                    {missing.length > 10 && (
                        <span className="text-sm text-muted-foreground self-center">
                            +{missing.length - 10} more
                        </span>
                    )}
                </div>
            </div>

            {/* Additional Keywords */}
            {additional.length > 0 && (
                <div>
                    <div className="flex items-center gap-2 mb-3">
                        <Star className="h-5 w-5 text-blue-500" />
                        <h4 className="font-semibold">Your Unique Skills ({additional.length})</h4>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {additional.slice(0, 8).map((keyword, i) => (
                            <KeywordBadge key={i} keyword={keyword} type="additional" />
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

interface SuggestionCardProps {
    category: string;
    priority: "high" | "medium" | "low";
    suggestion: string;
    impact: string;
}

export function SuggestionCard({
    category,
    priority,
    suggestion,
    impact,
}: SuggestionCardProps) {
    const priorityStyles = {
        high: {
            border: "border-l-red-500",
            bg: "bg-red-500/5",
            badge: "bg-red-500/20 text-red-500",
            icon: ArrowUp,
        },
        medium: {
            border: "border-l-amber-500",
            bg: "bg-amber-500/5",
            badge: "bg-amber-500/20 text-amber-500",
            icon: AlertTriangle,
        },
        low: {
            border: "border-l-blue-500",
            bg: "bg-blue-500/5",
            badge: "bg-blue-500/20 text-blue-500",
            icon: ArrowDown,
        },
    };

    const style = priorityStyles[priority];
    const Icon = style.icon;

    return (
        <motion.div
            className={cn(
                "border-l-4 rounded-lg p-4",
                style.border,
                style.bg
            )}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            whileHover={{ x: 4 }}
        >
            <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                        <span className="text-sm font-medium text-muted-foreground">
                            {category}
                        </span>
                        <span className={cn("px-2 py-0.5 rounded-full text-xs font-medium", style.badge)}>
                            <Icon className="inline h-3 w-3 mr-1" />
                            {priority} priority
                        </span>
                    </div>
                    <p className="font-medium mb-1">{suggestion}</p>
                    <p className="text-sm text-muted-foreground">{impact}</p>
                </div>
            </div>
        </motion.div>
    );
}

interface StrengthsListProps {
    strengths: string[];
}

export function StrengthsList({ strengths }: StrengthsListProps) {
    return (
        <div className="space-y-3">
            {strengths.map((strength, index) => (
                <motion.div
                    key={index}
                    className="flex items-start gap-3 p-3 rounded-lg bg-emerald-500/5 border border-emerald-500/20"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * index }}
                >
                    <CheckCircle className="h-5 w-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                    <p className="text-sm">{strength}</p>
                </motion.div>
            ))}
        </div>
    );
}

// Main Score Result Component
interface ATSScoreResultProps {
    analysis: {
        overallScore: number;
        skillsMatchScore: number;
        experienceMatchScore: number;
        keywordMatchScore: number;
        formatScore: number;
        matchedKeywords: string[];
        missingKeywords: string[];
        additionalKeywords?: string[];
        suggestions: Array<{
            category: string;
            priority: "high" | "medium" | "low";
            suggestion: string;
            impact: string;
        }>;
        strengths: string[];
    };
    jobTitle?: string;
    companyName?: string;
}

export function ATSScoreResult({
    analysis,
    jobTitle,
    companyName,
}: ATSScoreResultProps) {
    return (
        <div className="space-y-8">
            {/* Header with Main Score */}
            <motion.div
                className={cn(
                    "relative overflow-hidden rounded-2xl p-8 bg-gradient-to-br",
                    getScoreBackground(analysis.overallScore)
                )}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
            >
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-5">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_white_1px,_transparent_1px)] bg-[length:20px_20px]" />
                </div>

                <div className="relative flex flex-col md:flex-row items-center gap-8">
                    <ScoreCircle score={analysis.overallScore} size="xl" />

                    <div className="flex-1 text-center md:text-left">
                        <h2 className="text-2xl font-bold mb-2">
                            {analysis.overallScore >= 80
                                ? "Excellent Match! 🎉"
                                : analysis.overallScore >= 60
                                    ? "Good Match! 👍"
                                    : analysis.overallScore >= 40
                                        ? "Moderate Match"
                                        : "Needs Improvement"}
                        </h2>
                        {(jobTitle || companyName) && (
                            <p className="text-muted-foreground">
                                {jobTitle && <span className="font-medium">{jobTitle}</span>}
                                {companyName && (
                                    <span>
                                        {jobTitle && " at "}
                                        <span className="font-medium">{companyName}</span>
                                    </span>
                                )}
                            </p>
                        )}
                        <p className="mt-3 text-sm text-muted-foreground max-w-xl">
                            {analysis.overallScore >= 80
                                ? "Your CV is highly optimized for this role. You have an excellent chance of passing ATS filters."
                                : analysis.overallScore >= 60
                                    ? "Your CV shows good alignment. Consider adding the missing keywords to improve your chances."
                                    : "There are several areas where your CV could be optimized for this specific role."}
                        </p>
                    </div>
                </div>
            </motion.div>

            {/* Detailed Scores */}
            <section>
                <h3 className="text-lg font-semibold mb-4">Detailed Analysis</h3>
                <DetailedScores
                    skillsScore={analysis.skillsMatchScore}
                    experienceScore={analysis.experienceMatchScore}
                    keywordScore={analysis.keywordMatchScore}
                    formatScore={analysis.formatScore}
                />
            </section>

            {/* Keywords Analysis */}
            <section>
                <Card variant="glass">
                    <CardHeader>
                        <CardTitle>Keyword Analysis</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <KeywordsAnalysis
                            matched={analysis.matchedKeywords}
                            missing={analysis.missingKeywords}
                            additional={analysis.additionalKeywords}
                        />
                    </CardContent>
                </Card>
            </section>

            {/* Strengths */}
            {analysis.strengths.length > 0 && (
                <section>
                    <Card variant="glass">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Star className="h-5 w-5 text-amber-500" />
                                Your Strengths
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <StrengthsList strengths={analysis.strengths} />
                        </CardContent>
                    </Card>
                </section>
            )}

            {/* Suggestions */}
            {analysis.suggestions.length > 0 && (
                <section>
                    <Card variant="glass">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <TrendingUp className="h-5 w-5 text-primary" />
                                Improvement Suggestions
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {analysis.suggestions
                                    .sort((a, b) => {
                                        const order = { high: 0, medium: 1, low: 2 };
                                        return order[a.priority] - order[b.priority];
                                    })
                                    .map((suggestion, index) => (
                                        <SuggestionCard key={index} {...suggestion} />
                                    ))}
                            </div>
                        </CardContent>
                    </Card>
                </section>
            )}
        </div>
    );
}


