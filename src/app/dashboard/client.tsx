"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signOut } from "next-auth/react";
import { motion } from "framer-motion";
import {
    Sparkles,
    FileText,
    History,
    Settings,
    LogOut,
    Target,
    TrendingUp,
    Zap,
    ChevronRight,
    Plus,
    BarChart3,
    Clock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { ATSScoreResult } from "@/components/ats-score-result";
import { AIChatbot } from "@/components/ai-chatbot";
import { cn, formatRelativeTime, getScoreColor } from "@/lib/utils";

interface DashboardClientProps {
    user: {
        id: string;
        name: string;
        email: string;
        image?: string;
        cvUrl?: string;
        cvFileName?: string;
        cvUpdatedAt?: string;
        profile?: {
            fullName?: string;
            title?: string;
            skills?: string[];
        };
        dailyScansRemaining: number;
        totalScans: number;
    };
    recentScans: {
        id: string;
        jobTitle: string;
        companyName?: string;
        score: number;
        createdAt: string;
    }[];
}

export function DashboardClient({ user, recentScans }: DashboardClientProps) {
    const router = useRouter();
    const [activeTab, setActiveTab] = useState<"scan" | "history">("scan");
    const [isScanning, setIsScanning] = useState(false);
    const [scanResult, setScanResult] = useState<any>(null);
    const [scanError, setScanError] = useState<string | null>(null);
    const [formData, setFormData] = useState({
        jobTitle: "",
        companyName: "",
        jobDescription: "",
    });

    const handleScan = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.jobTitle || !formData.jobDescription) {
            setScanError("Lütfen iş unvanı ve iş açıklamasını doldurun");
            return;
        }

        if (user.dailyScansRemaining <= 0) {
            setScanError("Günlük tarama limitine ulaştınız. Yarın tekrar deneyin!");
            return;
        }

        setScanError(null);
        setIsScanning(true);
        setScanResult(null);

        try {
            const response = await fetch("/api/scan", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Tarama başarısız oldu");
            }

            setScanResult({
                analysis: data.data.analysis,
                jobTitle: formData.jobTitle,
                companyName: formData.companyName,
            });

            // Refresh to update remaining scans
            router.refresh();
        } catch (err) {
            setScanError(err instanceof Error ? err.message : "Bir hata oluştu");
        } finally {
            setIsScanning(false);
        }
    };

    const resetScan = () => {
        setScanResult(null);
        setFormData({ jobTitle: "", companyName: "", jobDescription: "" });
    };

    return (
        <div className="min-h-screen bg-background">
            {/* Header */}
            <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur-xl">
                <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                    <Link href="/dashboard" className="flex items-center gap-2">
                        <div className="p-1.5 rounded-lg bg-gradient-to-r from-primary to-purple-500">
                            <Sparkles className="h-4 w-4 text-white" />
                        </div>
                        <span className="font-bold text-lg">ATS Radar</span>
                    </Link>

                    <div className="flex items-center gap-4">
                        {/* Scans Remaining */}
                        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-muted">
                            <Zap className="h-4 w-4 text-primary" />
                            <span className="text-sm font-medium">
                                Bugün {user.dailyScansRemaining} tarama hakkı kaldı
                            </span>
                        </div>

                        {/* User Menu */}
                        <div className="relative group">
                            <button className="flex items-center gap-2 p-2 rounded-lg hover:bg-muted transition-colors">
                                <div className="h-8 w-8 rounded-full bg-gradient-to-r from-primary to-purple-500 flex items-center justify-center text-white font-medium">
                                    {user.name?.charAt(0) || "U"}
                                </div>
                                <span className="hidden md:block text-sm font-medium">
                                    {user.name}
                                </span>
                            </button>

                            <div className="absolute right-0 top-full mt-2 w-48 py-2 bg-card border rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                                <Link
                                    href="/settings"
                                    className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-muted transition-colors"
                                >
                                    <Settings className="h-4 w-4" />
                                    Ayarlar
                                </Link>
                                <button
                                    onClick={() => signOut({ callbackUrl: "/" })}
                                    className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-muted transition-colors w-full text-left text-destructive"
                                >
                                    <LogOut className="h-4 w-4" />
                                    Çıkış Yap
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="container mx-auto px-4 py-8">
                {/* Welcome Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-8"
                >
                    <h1 className="text-3xl font-bold mb-2">
                        Tekrar hoş geldin, {user.profile?.fullName?.split(" ")[0] || user.name.split(" ")[0]}! 👋
                    </h1>
                    <p className="text-muted-foreground">
                        {user.profile?.title
                            ? `${user.profile.title} olarak başvurularını optimize etmeye hazır mısın?`
                            : "Bugün iş başvurularını optimize edelim."}
                    </p>
                </motion.div>

                {/* İstatistik Kartları */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8"
                >
                    <Card variant="glass">
                        <CardContent className="p-4 flex items-center gap-4">
                            <div className="p-3 rounded-xl bg-primary/10">
                                <BarChart3 className="h-6 w-6 text-primary" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold">{user.totalScans}</p>
                                <p className="text-sm text-muted-foreground">Toplam Tarama</p>
                            </div>
                        </CardContent>
                    </Card>

                    <Card variant="glass">
                        <CardContent className="p-4 flex items-center gap-4">
                            <div className="p-3 rounded-xl bg-emerald-500/10">
                                <Zap className="h-6 w-6 text-emerald-500" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold">{user.dailyScansRemaining}</p>
                                <p className="text-sm text-muted-foreground">Bugün Kalan</p>
                            </div>
                        </CardContent>
                    </Card>

                    <Card variant="glass">
                        <CardContent className="p-4 flex items-center gap-4">
                            <div className="p-3 rounded-xl bg-purple-500/10">
                                <TrendingUp className="h-6 w-6 text-purple-500" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold">
                                    {user.profile?.skills?.length || 0}
                                </p>
                                <p className="text-sm text-muted-foreground">Takip Edilen Yetenek</p>
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>

                {/* Tabs */}
                <div className="flex gap-2 mb-6">
                    <button
                        onClick={() => {
                            setActiveTab("scan");
                            setScanResult(null);
                        }}
                        className={cn(
                            "flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors",
                            activeTab === "scan"
                                ? "bg-primary text-primary-foreground"
                                : "hover:bg-muted"
                        )}
                    >
                        <Target className="h-4 w-4" />
                        Yeni Tarama
                    </button>
                    <button
                        onClick={() => setActiveTab("history")}
                        className={cn(
                            "flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors",
                            activeTab === "history"
                                ? "bg-primary text-primary-foreground"
                                : "hover:bg-muted"
                        )}
                    >
                        <History className="h-4 w-4" />
                        Başvurularım
                    </button>
                </div>

                {/* Tab Content */}
                {activeTab === "scan" && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        {scanResult ? (
                            <div>
                                <div className="flex items-center justify-between mb-6">
                                    <h2 className="text-xl font-semibold">Analiz Sonuçları</h2>
                                    <Button variant="outline" onClick={resetScan}>
                                        <Plus className="h-4 w-4 mr-2" />
                                        Yeni Tarama
                                    </Button>
                                </div>
                                <ATSScoreResult
                                    analysis={scanResult.analysis}
                                    jobTitle={scanResult.jobTitle}
                                    companyName={scanResult.companyName}
                                />
                            </div>
                        ) : (
                            <div className="max-w-3xl mx-auto">
                                {/* Scan Form */}
                                <Card variant="glass">
                                    <CardHeader>
                                        <CardTitle className="flex items-center gap-2">
                                            <Target className="h-5 w-5 text-primary" />
                                            ATS Skor Analizörü
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <form onSubmit={handleScan} className="space-y-4">
                                            {scanError && (
                                                <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-sm">
                                                    {scanError}
                                                </div>
                                            )}

                                            <div>
                                                <label className="text-sm font-medium mb-1.5 block">
                                                    İş Unvanı *
                                                </label>
                                                <Input
                                                    placeholder="Örn: Kıdemli Yazılım Geliştirici"
                                                    value={formData.jobTitle}
                                                    onChange={(e) =>
                                                        setFormData({ ...formData, jobTitle: e.target.value })
                                                    }
                                                    required
                                                />
                                            </div>

                                            <div>
                                                <label className="text-sm font-medium mb-1.5 block">
                                                    Şirket Adı
                                                </label>
                                                <Input
                                                    placeholder="Örn: Google, Meta, Startup A.Ş."
                                                    value={formData.companyName}
                                                    onChange={(e) =>
                                                        setFormData({ ...formData, companyName: e.target.value })
                                                    }
                                                />
                                            </div>

                                            <div>
                                                <label className="text-sm font-medium mb-1.5 block">
                                                    İş Açıklaması *
                                                </label>
                                                <Textarea
                                                    placeholder="İş ilanının tamamını buraya yapıştırın..."
                                                    rows={10}
                                                    value={formData.jobDescription}
                                                    onChange={(e) =>
                                                        setFormData({
                                                            ...formData,
                                                            jobDescription: e.target.value,
                                                        })
                                                    }
                                                    required
                                                />
                                                <p className="text-xs text-muted-foreground mt-1">
                                                    En iyi sonuçlar için tüm iş ilanını kopyalayıp yapıştırın
                                                </p>
                                            </div>

                                            <Button
                                                type="submit"
                                                variant="gradient"
                                                className="w-full"
                                                disabled={isScanning || user.dailyScansRemaining <= 0}
                                                isLoading={isScanning}
                                            >
                                                {isScanning ? (
                                                    "Analiz ediliyor..."
                                                ) : (
                                                    <>
                                                        <Sparkles className="mr-2 h-4 w-4" />
                                                        Eşleşmeyi Analiz Et
                                                    </>
                                                )}
                                            </Button>
                                        </form>
                                    </CardContent>
                                </Card>

                                {/* Nasıl Çalışır */}
                                <div className="mt-8">
                                    <Card variant="glass">
                                        <CardHeader>
                                            <CardTitle className="text-lg">Nasıl Çalışır</CardTitle>
                                        </CardHeader>
                                        <CardContent className="space-y-4">
                                            {[
                                                {
                                                    step: "1",
                                                    title: "İş Açıklamasını Yapıştır",
                                                    desc: "LinkedIn, Indeed veya herhangi bir iş sitesinden tüm ilanı kopyalayın.",
                                                },
                                                {
                                                    step: "2",
                                                    title: "Yapay Zeka Analizi",
                                                    desc: "Yapay zekamız CV'nizi iş gereksinimlerine göre karşılaştırır.",
                                                },
                                                {
                                                    step: "3",
                                                    title: "Uygulanabilir İpuçları Alın",
                                                    desc: "CV'nize hangi anahtar kelimeleri ve yetenekleri ekleyeceğinizi görün.",
                                                },
                                            ].map((item) => (
                                                <div key={item.step} className="flex gap-4">
                                                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
                                                        {item.step}
                                                    </div>
                                                    <div>
                                                        <p className="font-medium">{item.title}</p>
                                                        <p className="text-sm text-muted-foreground">
                                                            {item.desc}
                                                        </p>
                                                    </div>
                                                </div>
                                            ))}
                                        </CardContent>
                                    </Card>
                                </div>

                                {recentScans.length > 0 && (
                                    <div className="mt-8">
                                        <Card variant="glass">
                                            <CardHeader>
                                                <CardTitle className="text-lg flex items-center justify-between">
                                                    Son Taramalar
                                                    <button
                                                        onClick={() => setActiveTab("history")}
                                                        className="text-sm text-primary font-normal hover:underline"
                                                    >
                                                        Tümünü Gör
                                                    </button>
                                                </CardTitle>
                                            </CardHeader>
                                            <CardContent className="space-y-3">
                                                {recentScans.slice(0, 3).map((scan) => (
                                                    <Link
                                                        key={scan.id}
                                                        href={`/dashboard/scan/${scan.id}`}
                                                        className="flex items-center justify-between p-3 rounded-lg hover:bg-muted transition-colors"
                                                    >
                                                        <div>
                                                            <p className="font-medium">{scan.jobTitle}</p>
                                                            <p className="text-sm text-muted-foreground">
                                                                {scan.companyName || "Şirket belirtilmemiş"}
                                                            </p>
                                                        </div>
                                                        <div className="text-right">
                                                            <p className={cn("font-bold", getScoreColor(scan.score))}>
                                                                {scan.score}%
                                                            </p>
                                                            <p className="text-xs text-muted-foreground">
                                                                {formatRelativeTime(scan.createdAt)}
                                                            </p>
                                                        </div>
                                                    </Link>
                                                ))}
                                            </CardContent>
                                        </Card>
                                    </div>
                                )}
                            </div>
                        )}
                    </motion.div>
                )}

                {activeTab === "history" && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <Card variant="glass">
                            <CardHeader>
                                <CardTitle>Başvurularım</CardTitle>
                            </CardHeader>
                            <CardContent>
                                {recentScans.length === 0 ? (
                                    <div className="text-center py-12">
                                        <div className="p-4 rounded-full bg-muted inline-block mb-4">
                                            <FileText className="h-8 w-8 text-muted-foreground" />
                                        </div>
                                        <h3 className="font-semibold mb-2">Henüz tarama yok</h3>
                                        <p className="text-muted-foreground mb-4">
                                            İlk iş başvurunuzu analiz ederek başlayın
                                        </p>
                                        <Button onClick={() => setActiveTab("scan")}>
                                            <Plus className="h-4 w-4 mr-2" />
                                            Yeni Tarama
                                        </Button>
                                    </div>
                                ) : (
                                    <div className="space-y-3">
                                        {recentScans.map((scan) => (
                                            <Link
                                                key={scan.id}
                                                href={`/dashboard/scan/${scan.id}`}
                                                className="flex items-center justify-between p-4 rounded-xl hover:bg-muted transition-colors border"
                                            >
                                                <div className="flex items-center gap-4">
                                                    <div
                                                        className={cn(
                                                            "w-14 h-14 rounded-xl flex items-center justify-center font-bold text-lg",
                                                            scan.score >= 70
                                                                ? "bg-emerald-500/10 text-emerald-500"
                                                                : scan.score >= 50
                                                                    ? "bg-amber-500/10 text-amber-500"
                                                                    : "bg-red-500/10 text-red-500"
                                                        )}
                                                    >
                                                        {scan.score}
                                                    </div>
                                                    <div>
                                                        <p className="font-semibold">{scan.jobTitle}</p>
                                                        <p className="text-sm text-muted-foreground">
                                                            {scan.companyName || "Şirket belirtilmemiş"}
                                                        </p>
                                                        <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                                                            <Clock className="h-3 w-3" />
                                                            {formatRelativeTime(scan.createdAt)}
                                                        </div>
                                                    </div>
                                                </div>
                                                <ChevronRight className="h-5 w-5 text-muted-foreground" />
                                            </Link>
                                        ))}
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </motion.div>
                )}
            </main>

            {/* AI Chatbot */}
            <AIChatbot />
        </div>
    );
}


