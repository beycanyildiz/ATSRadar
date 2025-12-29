"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signOut } from "next-auth/react";
import { motion } from "framer-motion";
import {
    ArrowLeft,
    Briefcase,
    GraduationCap,
    Award,
    Code,
    Globe,
    Mail,
    Phone,
    MapPin,
    Linkedin,
    Github,
    ExternalLink,
    Calendar,
    Sparkles,
    FileText,
    LogOut,
    Upload,
    Languages,
    FolderGit2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AIChatbot } from "@/components/ai-chatbot";

interface SettingsClientProps {
    user: {
        id: string;
        name: string;
        email: string;
        image?: string;
        profileImage?: string;
        profile?: {
            fullName?: string;
            title?: string;
            email?: string;
            phone?: string;
            location?: string;
            linkedIn?: string;
            github?: string;
            portfolio?: string;
            summary?: string;
            skills?: string[];
            experience?: {
                company: string;
                role: string;
                duration: string;
                description: string;
            }[];
            education?: {
                institution: string;
                degree: string;
                field: string;
                year: string;
            }[];
            projects?: {
                name: string;
                description: string;
                technologies: string[];
                link?: string;
            }[];
            certifications?: string[];
            languages?: string[];
        };
        masterCvUploadedAt?: string;
    };
}

// Skill renkleri - her skill için farklı renk
const skillColors = [
    "bg-blue-500/20 text-blue-400 border-blue-500/30",
    "bg-cyan-500/20 text-cyan-400 border-cyan-500/30",
    "bg-green-500/20 text-green-400 border-green-500/30",
    "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
    "bg-orange-500/20 text-orange-400 border-orange-500/30",
    "bg-red-500/20 text-red-400 border-red-500/30",
    "bg-pink-500/20 text-pink-400 border-pink-500/30",
    "bg-purple-500/20 text-purple-400 border-purple-500/30",
    "bg-indigo-500/20 text-indigo-400 border-indigo-500/30",
    "bg-teal-500/20 text-teal-400 border-teal-500/30",
];

export function SettingsClient({ user }: SettingsClientProps) {
    const router = useRouter();
    const [isSigningOut, setIsSigningOut] = useState(false);

    const handleSignOut = async () => {
        setIsSigningOut(true);
        await signOut({ callbackUrl: "/" });
    };

    const profile = user.profile;
    const hasProfile = profile && Object.keys(profile).length > 0;

    return (
        <div className="min-h-screen bg-[#0a0a0f]">
            {/* Header */}
            <header className="sticky top-0 z-40 border-b border-white/5 bg-[#0a0a0f]/80 backdrop-blur-xl">
                <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                    <Link href="/dashboard" className="flex items-center gap-2">
                        <div className="p-1.5 rounded-lg bg-gradient-to-r from-primary to-purple-500">
                            <Sparkles className="h-4 w-4 text-white" />
                        </div>
                        <span className="font-bold text-lg text-white">ATS Radar</span>
                    </Link>

                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={handleSignOut}
                        disabled={isSigningOut}
                        className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
                    >
                        <LogOut className="h-4 w-4 mr-2" />
                        {isSigningOut ? "Çıkış yapılıyor..." : "Çıkış Yap"}
                    </Button>
                </div>
            </header>

            {/* Main Content */}
            <main className="container mx-auto px-4 py-8 max-w-7xl">
                {/* Back Button */}
                <Link
                    href="/dashboard"
                    className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition-colors"
                >
                    <ArrowLeft className="h-4 w-4" />
                    Back to Dashboard
                </Link>

                {/* Page Title */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-8"
                >
                    <h1 className="text-3xl font-bold mb-2 text-white">Profil & Ayarlar</h1>
                    <p className="text-gray-400">
                        CV'nizden çıkarılan profesyonel profiliniz
                    </p>
                </motion.div>

                {!hasProfile ? (
                    // No Profile State
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <Card className="bg-[#13131a] border-white/10">
                            <CardContent className="p-12 text-center">
                                <div className="p-6 rounded-full bg-primary/10 inline-block mb-6">
                                    <FileText className="h-12 w-12 text-primary" />
                                </div>
                                <h2 className="text-2xl font-bold mb-3 text-white">Henüz Profil Yok</h2>
                                <p className="text-gray-400 mb-6 max-w-md mx-auto">
                                    Profesyonel profilinizi oluşturmak için CV'nizi yükleyin. Yapay zekamız
                                    yeteneklerinizi, deneyimlerinizi ve eğitiminizi otomatik olarak çıkaracak.
                                </p>
                                <Button
                                    variant="gradient"
                                    size="lg"
                                    onClick={() => router.push("/onboarding")}
                                >
                                    <Upload className="h-5 w-5 mr-2" />
                                    CV Yükle
                                </Button>
                            </CardContent>
                        </Card>
                    </motion.div>
                ) : (
                    // Profile Content
                    <div className="space-y-6">
                        {/* Hero Section with Profile */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="relative"
                        >
                            {/* Gradient Background */}
                            <div className="h-48 rounded-3xl bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 relative overflow-hidden">
                                <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20" />
                            </div>

                            {/* Profile Card */}
                            <div className="relative -mt-32 px-6">
                                <div className="bg-[#13131a] border border-white/10 rounded-3xl p-8">
                                    <div className="flex flex-col md:flex-row gap-8 items-start">
                                        {/* Avatar */}
                                        <div className="relative">
                                            <div className="h-40 w-40 rounded-3xl bg-gradient-to-br from-purple-500 to-pink-500 p-1">
                                                <div className="h-full w-full rounded-3xl overflow-hidden bg-[#13131a]">
                                                    {(user.profileImage || user.image) ? (
                                                        <img
                                                            src={user.profileImage || user.image}
                                                            alt={profile.fullName || user.name}
                                                            className="h-full w-full object-cover"
                                                        />
                                                    ) : (
                                                        <div className="h-full w-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                                                            <span className="text-5xl font-bold text-white">
                                                                {(profile.fullName || user.name)
                                                                    .charAt(0)
                                                                    .toUpperCase()}
                                                            </span>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                            <div className="absolute -bottom-2 -right-2 p-2.5 rounded-xl bg-emerald-500 shadow-lg">
                                                <Sparkles className="h-5 w-5 text-white" />
                                            </div>
                                        </div>

                                        {/* Info */}
                                        <div className="flex-1">
                                            <h2 className="text-4xl font-bold mb-2 text-white">
                                                {profile.fullName || user.name}
                                            </h2>
                                            {profile.title && (
                                                <p className="text-xl text-gray-400 mb-4">
                                                    {profile.title}
                                                </p>
                                            )}
                                            {profile.summary && (
                                                <p className="text-gray-400 max-w-3xl leading-relaxed">
                                                    {profile.summary}
                                                </p>
                                            )}
                                        </div>

                                        {/* Update Button */}
                                        <Button
                                            onClick={() => router.push("/onboarding")}
                                            className="bg-white/10 hover:bg-white/20 text-white border border-white/20"
                                        >
                                            <Upload className="h-4 w-4 mr-2" />
                                            CV'yi Güncelle
                                        </Button>
                                    </div>

                                    {/* İletişim Bilgileri */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-8 pt-8 border-t border-white/10">
                                        {profile.email && (
                                            <div className="flex items-center gap-3 text-sm">
                                                <div className="p-2 rounded-lg bg-blue-500/10">
                                                    <Mail className="h-4 w-4 text-blue-400" />
                                                </div>
                                                <a
                                                    href={`mailto:${profile.email}`}
                                                    className="text-gray-300 hover:text-white transition-colors"
                                                >
                                                    {profile.email}
                                                </a>
                                            </div>
                                        )}
                                        {profile.phone && (
                                            <div className="flex items-center gap-3 text-sm">
                                                <div className="p-2 rounded-lg bg-green-500/10">
                                                    <Phone className="h-4 w-4 text-green-400" />
                                                </div>
                                                <a
                                                    href={`tel:${profile.phone}`}
                                                    className="text-gray-300 hover:text-white transition-colors"
                                                >
                                                    {profile.phone}
                                                </a>
                                            </div>
                                        )}
                                        {profile.location && (
                                            <div className="flex items-center gap-3 text-sm">
                                                <div className="p-2 rounded-lg bg-purple-500/10">
                                                    <MapPin className="h-4 w-4 text-purple-400" />
                                                </div>
                                                <span className="text-gray-300">{profile.location}</span>
                                            </div>
                                        )}
                                        {profile.linkedIn && (
                                            <div className="flex items-center gap-3 text-sm">
                                                <div className="p-2 rounded-lg bg-blue-500/10">
                                                    <Linkedin className="h-4 w-4 text-blue-400" />
                                                </div>
                                                <a
                                                    href={profile.linkedIn}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-gray-300 hover:text-white transition-colors flex items-center gap-1"
                                                >
                                                    LinkedIn
                                                    <ExternalLink className="h-3 w-3" />
                                                </a>
                                            </div>
                                        )}
                                        {profile.github && (
                                            <div className="flex items-center gap-3 text-sm">
                                                <div className="p-2 rounded-lg bg-gray-500/10">
                                                    <Github className="h-4 w-4 text-gray-400" />
                                                </div>
                                                <a
                                                    href={profile.github}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-gray-300 hover:text-white transition-colors flex items-center gap-1"
                                                >
                                                    GitHub
                                                    <ExternalLink className="h-3 w-3" />
                                                </a>
                                            </div>
                                        )}
                                        {profile.portfolio && (
                                            <div className="flex items-center gap-3 text-sm">
                                                <div className="p-2 rounded-lg bg-pink-500/10">
                                                    <Globe className="h-4 w-4 text-pink-400" />
                                                </div>
                                                <a
                                                    href={profile.portfolio}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-gray-300 hover:text-white transition-colors flex items-center gap-1"
                                                >
                                                    Portfolio
                                                    <ExternalLink className="h-3 w-3" />
                                                </a>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Two Column Layout */}
                        <div className="grid lg:grid-cols-2 gap-6">
                            {/* Left Column */}
                            <div className="space-y-6">
                                {/* Skills */}
                                {profile.skills && profile.skills.length > 0 && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.1 }}
                                    >
                                        <Card className="bg-[#13131a] border-white/10">
                                            <CardHeader>
                                                <CardTitle className="flex items-center gap-2 text-white">
                                                    <Code className="h-5 w-5 text-purple-400" />
                                                    Yetenekler
                                                </CardTitle>
                                            </CardHeader>
                                            <CardContent>
                                                <div className="flex flex-wrap gap-2">
                                                    {profile.skills.map((skill, index) => (
                                                        <motion.div
                                                            key={index}
                                                            initial={{ opacity: 0, scale: 0.8 }}
                                                            animate={{ opacity: 1, scale: 1 }}
                                                            transition={{ delay: index * 0.03 }}
                                                            className={`px-4 py-2 rounded-xl border font-medium text-sm ${skillColors[index % skillColors.length]
                                                                }`}
                                                        >
                                                            {skill}
                                                        </motion.div>
                                                    ))}
                                                </div>
                                            </CardContent>
                                        </Card>
                                    </motion.div>
                                )}

                                {/* Education */}
                                {profile.education && profile.education.length > 0 && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.2 }}
                                    >
                                        <Card className="bg-[#13131a] border-white/10">
                                            <CardHeader>
                                                <CardTitle className="flex items-center gap-2 text-white">
                                                    <GraduationCap className="h-5 w-5 text-blue-400" />
                                                    Eğitim
                                                </CardTitle>
                                            </CardHeader>
                                            <CardContent className="space-y-4">
                                                {profile.education.map((edu, index) => (
                                                    <div
                                                        key={index}
                                                        className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 transition-colors"
                                                    >
                                                        <div className="flex-shrink-0">
                                                            <div className="h-12 w-12 rounded-xl bg-blue-500/20 flex items-center justify-center">
                                                                <GraduationCap className="h-6 w-6 text-blue-400" />
                                                            </div>
                                                        </div>
                                                        <div className="flex-1">
                                                            <h3 className="font-semibold text-white">{edu.degree}</h3>
                                                            <p className="text-blue-400 text-sm mt-1">
                                                                {edu.institution}
                                                            </p>
                                                            <div className="flex items-center gap-3 mt-2 text-sm text-gray-400">
                                                                <span>{edu.field}</span>
                                                                <span>•</span>
                                                                <span>{edu.year}</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </CardContent>
                                        </Card>
                                    </motion.div>
                                )}

                                {/* Certifications & Languages */}
                                <div className="grid gap-6">
                                    {profile.certifications && profile.certifications.length > 0 && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: 0.3 }}
                                        >
                                            <Card className="bg-[#13131a] border-white/10">
                                                <CardHeader>
                                                    <CardTitle className="flex items-center gap-2 text-white">
                                                        <Award className="h-5 w-5 text-yellow-400" />
                                                        Sertifikalar
                                                    </CardTitle>
                                                </CardHeader>
                                                <CardContent>
                                                    <ul className="space-y-2">
                                                        {profile.certifications.map((cert, index) => (
                                                            <li
                                                                key={index}
                                                                className="flex items-start gap-3 text-sm text-gray-300"
                                                            >
                                                                <div className="h-2 w-2 rounded-full bg-yellow-400 mt-1.5 flex-shrink-0" />
                                                                <span>{cert}</span>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </CardContent>
                                            </Card>
                                        </motion.div>
                                    )}

                                    {profile.languages && profile.languages.length > 0 && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: 0.4 }}
                                        >
                                            <Card className="bg-[#13131a] border-white/10">
                                                <CardHeader>
                                                    <CardTitle className="flex items-center gap-2 text-white">
                                                        <Languages className="h-5 w-5 text-green-400" />
                                                        Diller
                                                    </CardTitle>
                                                </CardHeader>
                                                <CardContent>
                                                    <div className="flex flex-wrap gap-2">
                                                        {profile.languages.map((lang, index) => (
                                                            <div
                                                                key={index}
                                                                className="px-4 py-2 rounded-xl bg-green-500/20 text-green-400 border border-green-500/30 text-sm font-medium"
                                                            >
                                                                {lang}
                                                            </div>
                                                        ))}
                                                    </div>
                                                </CardContent>
                                            </Card>
                                        </motion.div>
                                    )}
                                </div>
                            </div>

                            {/* Sağ Sütun */}
                            <div className="space-y-6">
                                {/* İş Deneyimi */}
                                {profile.experience && profile.experience.length > 0 && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.15 }}
                                    >
                                        <Card className="bg-[#13131a] border-white/10">
                                            <CardHeader>
                                                <CardTitle className="flex items-center gap-2 text-white">
                                                    <Briefcase className="h-5 w-5 text-purple-400" />
                                                    İş Deneyimi
                                                </CardTitle>
                                            </CardHeader>
                                            <CardContent className="space-y-6">
                                                {profile.experience.map((exp, index) => (
                                                    <div
                                                        key={index}
                                                        className="relative pl-8 pb-8 border-l-2 border-purple-500/30 last:pb-0"
                                                    >
                                                        <div className="absolute -left-[9px] top-0 h-4 w-4 rounded-full bg-purple-500 ring-4 ring-[#13131a]" />
                                                        <div className="space-y-2">
                                                            <div className="flex items-start justify-between gap-4">
                                                                <div>
                                                                    <h3 className="font-semibold text-lg text-white">
                                                                        {exp.role}
                                                                    </h3>
                                                                    <p className="text-purple-400 font-medium">
                                                                        {exp.company}
                                                                    </p>
                                                                </div>
                                                                <span className="text-sm text-gray-400 whitespace-nowrap">
                                                                    {exp.duration}
                                                                </span>
                                                            </div>
                                                            {exp.description && (
                                                                <p className="text-sm text-gray-400 leading-relaxed">
                                                                    {exp.description}
                                                                </p>
                                                            )}
                                                        </div>
                                                    </div>
                                                ))}
                                            </CardContent>
                                        </Card>
                                    </motion.div>
                                )}

                                {/* Projeler */}
                                {profile.projects && profile.projects.length > 0 && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.25 }}
                                    >
                                        <Card className="bg-[#13131a] border-white/10">
                                            <CardHeader>
                                                <CardTitle className="flex items-center gap-2 text-white">
                                                    <FolderGit2 className="h-5 w-5 text-cyan-400" />
                                                    Projeler
                                                </CardTitle>
                                            </CardHeader>
                                            <CardContent className="space-y-4">
                                                {profile.projects.map((project, index) => (
                                                    <div
                                                        key={index}
                                                        className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-500/50 transition-colors"
                                                    >
                                                        <div className="flex items-start justify-between mb-3">
                                                            <h3 className="font-semibold text-white">{project.name}</h3>
                                                            {project.link && (
                                                                <a
                                                                    href={project.link}
                                                                    target="_blank"
                                                                    rel="noopener noreferrer"
                                                                    className="text-cyan-400 hover:text-cyan-300 transition-colors"
                                                                >
                                                                    <ExternalLink className="h-4 w-4" />
                                                                </a>
                                                            )}
                                                        </div>
                                                        <p className="text-sm text-gray-400 mb-3 leading-relaxed">
                                                            {project.description}
                                                        </p>
                                                        <div className="flex flex-wrap gap-2">
                                                            {project.technologies.map((tech, techIndex) => (
                                                                <span
                                                                    key={techIndex}
                                                                    className="px-2.5 py-1 rounded-lg text-xs bg-cyan-500/20 text-cyan-400 border border-cyan-500/30"
                                                                >
                                                                    {tech}
                                                                </span>
                                                            ))}
                                                        </div>
                                                    </div>
                                                ))}
                                            </CardContent>
                                        </Card>
                                    </motion.div>
                                )}
                            </div>
                        </div>

                        {/* CV Yükleme Bilgisi */}
                        {user.masterCvUploadedAt && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5 }}
                            >
                                <Card className="bg-[#13131a] border-white/10">
                                    <CardContent className="p-4">
                                        <div className="flex items-center justify-between text-sm">
                                            <div className="flex items-center gap-3 text-gray-400">
                                                <FileText className="h-4 w-4" />
                                                <span>
                                                    CV son güncelleme:{" "}
                                                    {new Date(user.masterCvUploadedAt).toLocaleDateString("tr-TR", {
                                                        year: "numeric",
                                                        month: "long",
                                                        day: "numeric",
                                                    })}
                                                </span>
                                            </div>
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                onClick={() => router.push("/onboarding")}
                                                className="text-gray-400 hover:text-white"
                                            >
                                                Güncelle
                                            </Button>
                                        </div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        )}
                    </div>
                )}
            </main>

            {/* AI Chatbot */}
            <AIChatbot />
        </div>
    );
}
