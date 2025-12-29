import { notFound } from "next/navigation";
import Link from "next/link";
import { requireAuth } from "@/lib/auth/server";
import { connectToDatabase } from "@/lib/db/mongoose";
import { ScanHistory } from "@/lib/db/models/scan.model";
import { AIChatbot } from "@/components/ai-chatbot";
import { ArrowLeft, Radar } from "lucide-react";
import { ScanDetailClient } from "./client";

interface PageProps {
    params: Promise<{ id: string }>;
}

export default async function ScanDetailPage({ params }: PageProps) {
    const sessionUser = await requireAuth();
    const { id } = await params;

    await connectToDatabase();
    const scan = await ScanHistory.findOne({
        _id: id,
        userId: sessionUser.id,
    }).lean();

    if (!scan) {
        notFound();
    }

    return (
        <div className="min-h-screen bg-background">
            {/* Header */}
            <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur-xl">
                <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                    <Link href="/dashboard" className="flex items-center gap-2">
                        <div className="p-1.5 rounded-lg bg-gradient-to-r from-primary to-purple-500">
                            <Radar className="h-4 w-4 text-white" />
                        </div>
                        <span className="font-bold text-lg">ATS Radar</span>
                    </Link>
                </div>
            </header>

            {/* Main Content */}
            <main className="container mx-auto px-4 py-8">
                {/* Back Button */}
                <Link
                    href="/dashboard"
                    className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors"
                >
                    <ArrowLeft className="h-4 w-4" />
                    Panele Dön
                </Link>

                {/* Client Component */}
                <ScanDetailClient
                    scan={{
                        jobTitle: scan.jobTitle,
                        companyName: scan.companyName,
                        jobDescription: scan.jobDescription,
                        analysis: {
                            overallScore: scan.analysis.overallScore,
                            skillsMatchScore: scan.analysis.skillsMatchScore,
                            experienceMatchScore: scan.analysis.experienceMatchScore,
                            keywordMatchScore: scan.analysis.keywordMatchScore,
                            formatScore: scan.analysis.formatScore,
                            matchedKeywords: scan.analysis.matchedKeywords,
                            missingKeywords: scan.analysis.missingKeywords,
                            additionalKeywords: scan.analysis.additionalKeywords,
                            suggestions: scan.analysis.suggestions,
                            strengths: scan.analysis.strengths,
                        },
                    }}
                />
            </main>

            {/* AI Chatbot */}
            <AIChatbot />
        </div>
    );
}
