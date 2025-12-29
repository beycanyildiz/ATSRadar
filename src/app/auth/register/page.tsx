"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { motion } from "framer-motion";
import { z } from "zod";
import {
    Radar,
    Mail,
    Lock,
    Eye,
    EyeOff,
    ArrowRight,
    Loader2,
    User,
    Building2,
    Briefcase,
    Target,
    Check,
    Square,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

// ===========================================
// Zod Validation Schema
// ===========================================
const step1Schema = z.object({
    name: z.string().min(2, "İsim en az 2 karakter olmalıdır"),
    email: z.string().email("Geçerli bir e-posta adresi girin"),
    password: z
        .string()
        .min(8, "Şifre en az 8 karakter olmalıdır")
        .regex(/[A-Z]/, "Şifre en az bir büyük harf içermelidir")
        .regex(/[a-z]/, "Şifre en az bir küçük harf içermelidir")
        .regex(/[0-9]/, "Şifre en az bir rakam içermelidir"),
    acceptTerms: z.boolean().refine((val) => val === true, {
        message: "Kullanım Koşulları ve Gizlilik Politikası'nı kabul etmelisiniz",
    }),
});

const step2Schema = z.object({
    targetIndustry: z.string().optional(),
    experienceLevel: z.string().optional(),
    dreamCompany: z.string().optional(),
});

// Combined schema for form data
interface FormDataType {
    name: string;
    email: string;
    password: string;
    acceptTerms: boolean;
    targetIndustry: string;
    experienceLevel: string;
    dreamCompany: string;
}

const INDUSTRIES = [
    "Teknoloji",
    "Finans",
    "Sağlık",
    "Pazarlama",
    "Eğitim",
    "Danışmanlık",
    "Üretim",
    "Perakende",
    "Medya",
    "Diğer",
];

const EXPERIENCE_LEVELS = [
    { value: "junior", label: "Giriş Seviyesi (0-2 yıl)" },
    { value: "mid", label: "Orta Seviye (2-5 yıl)" },
    { value: "senior", label: "Kıdemli (5-10 yıl)" },
    { value: "lead", label: "Lider/Yönetici (10+ yıl)" },
    { value: "executive", label: "Yönetim Kurulu" },
];

export default function RegisterPage() {
    const router = useRouter();
    const [step, setStep] = useState(1);
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [isGoogleLoading, setIsGoogleLoading] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [formData, setFormData] = useState<FormDataType>({
        name: "",
        email: "",
        password: "",
        acceptTerms: false,
        targetIndustry: "",
        experienceLevel: "",
        dreamCompany: "",
    });

    const validateStep1 = (): boolean => {
        const result = step1Schema.safeParse({
            name: formData.name,
            email: formData.email,
            password: formData.password,
            acceptTerms: formData.acceptTerms,
        });

        if (!result.success) {
            const fieldErrors: Record<string, string> = {};
            result.error.issues.forEach((issue) => {
                if (issue.path[0]) {
                    fieldErrors[issue.path[0].toString()] = issue.message;
                }
            });
            setErrors(fieldErrors);
            return false;
        }

        setErrors({});
        return true;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (step === 1) {
            if (!validateStep1()) return;
            setStep(2);
            return;
        }

        // Submit registration
        setErrors({});
        setIsLoading(true);

        try {
            const response = await fetch("/api/auth/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    ...formData,
                    acceptTerms: formData.acceptTerms,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                setErrors({ general: data.error || "Registration failed" });
                return;
            }

            // Auto sign in after registration
            const signInResult = await signIn("credentials", {
                email: formData.email,
                password: formData.password,
                redirect: false,
            });

            if (signInResult?.error) {
                router.push("/auth/login?registered=true");
            } else {
                router.push("/onboarding");
            }
        } catch {
            setErrors({ general: "An unexpected error occurred" });
        } finally {
            setIsLoading(false);
        }
    };

    const handleGoogleSignIn = async () => {
        if (!formData.acceptTerms) {
            setErrors({ acceptTerms: "You must accept the Terms of Service and Privacy Policy" });
            return;
        }

        setIsGoogleLoading(true);
        try {
            await signIn("google", { callbackUrl: "/onboarding" });
        } catch {
            setErrors({ general: "Failed to sign in with Google" });
            setIsGoogleLoading(false);
        }
    };

    const toggleAcceptTerms = () => {
        setFormData({
            ...formData,
            acceptTerms: !formData.acceptTerms as unknown as true
        });
        // Clear the error when checked
        if (!formData.acceptTerms) {
            setErrors((prev) => {
                const newErrors = { ...prev };
                delete newErrors.acceptTerms;
                return newErrors;
            });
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
                className="w-full max-w-md relative z-10"
            >
                {/* Logo */}
                <Link href="/" className="flex items-center justify-center gap-2 mb-8">
                    <div className="p-2 rounded-lg bg-gradient-to-r from-primary to-purple-500">
                        <Radar className="h-5 w-5 text-white" />
                    </div>
                    <span className="font-bold text-xl">ATS Radar</span>
                </Link>

                <Card variant="glass">
                    <CardHeader className="text-center">
                        <CardTitle className="text-2xl">
                            {step === 1 ? "Hesabınızı Oluşturun" : "Kendinizi Tanıtın"}
                        </CardTitle>
                        <CardDescription>
                            {step === 1
                                ? "Hayalinizdeki işe giden yolculuğunuza başlayın"
                                : "Deneyiminizi kişiselleştirmemize yardımcı olun"}
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        {/* Progress Steps */}
                        <div className="flex items-center justify-center gap-2 mb-6">
                            <div
                                className={`h-2 w-16 rounded-full transition-colors ${step >= 1 ? "bg-primary" : "bg-muted"
                                    }`}
                            />
                            <div
                                className={`h-2 w-16 rounded-full transition-colors ${step >= 2 ? "bg-primary" : "bg-muted"
                                    }`}
                            />
                        </div>

                        {step === 1 && (
                            <>
                                {/* Google Sign Up */}
                                <Button
                                    variant="outline"
                                    className="w-full mb-4"
                                    onClick={handleGoogleSignIn}
                                    disabled={isGoogleLoading}
                                >
                                    {isGoogleLoading ? (
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    ) : (
                                        <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24">
                                            <path
                                                fill="currentColor"
                                                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                                            />
                                            <path
                                                fill="currentColor"
                                                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                                            />
                                            <path
                                                fill="currentColor"
                                                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                                            />
                                            <path
                                                fill="currentColor"
                                                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                                            />
                                        </svg>
                                    )}
                                    Google ile kayıt ol
                                </Button>

                                <div className="relative mb-6">
                                    <div className="absolute inset-0 flex items-center">
                                        <div className="w-full border-t" />
                                    </div>
                                    <div className="relative flex justify-center text-xs uppercase">
                                        <span className="bg-card px-2 text-muted-foreground">
                                            veya e-posta ile kayıt ol
                                        </span>
                                    </div>
                                </div>
                            </>
                        )}

                        {/* General Error Message */}
                        {errors.general && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                className="mb-4 p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-sm"
                            >
                                {errors.general}
                            </motion.div>
                        )}

                        {/* Form */}
                        <form onSubmit={handleSubmit} className="space-y-4">
                            {step === 1 ? (
                                <>
                                    <div>
                                        <label className="text-sm font-medium mb-1.5 block">
                                            Ad Soyad
                                        </label>
                                        <Input
                                            type="text"
                                            placeholder="Örn: Ahmet Yılmaz"
                                            icon={<User className="h-4 w-4" />}
                                            value={formData.name}
                                            onChange={(e) =>
                                                setFormData({ ...formData, name: e.target.value })
                                            }
                                            error={!!errors.name}
                                        />
                                        {errors.name && (
                                            <p className="text-xs text-destructive mt-1">{errors.name}</p>
                                        )}
                                    </div>

                                    <div>
                                        <label className="text-sm font-medium mb-1.5 block">
                                            E-posta
                                        </label>
                                        <Input
                                            type="email"
                                            placeholder="you@example.com"
                                            icon={<Mail className="h-4 w-4" />}
                                            value={formData.email}
                                            onChange={(e) =>
                                                setFormData({ ...formData, email: e.target.value })
                                            }
                                            error={!!errors.email}
                                        />
                                        {errors.email && (
                                            <p className="text-xs text-destructive mt-1">{errors.email}</p>
                                        )}
                                    </div>

                                    <div>
                                        <label className="text-sm font-medium mb-1.5 block">
                                            Şifre
                                        </label>
                                        <div className="relative">
                                            <Input
                                                type={showPassword ? "text" : "password"}
                                                placeholder="••••••••"
                                                icon={<Lock className="h-4 w-4" />}
                                                value={formData.password}
                                                onChange={(e) =>
                                                    setFormData({ ...formData, password: e.target.value })
                                                }
                                                error={!!errors.password}
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setShowPassword(!showPassword)}
                                                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                                            >
                                                {showPassword ? (
                                                    <EyeOff className="h-4 w-4" />
                                                ) : (
                                                    <Eye className="h-4 w-4" />
                                                )}
                                            </button>
                                        </div>
                                        {errors.password ? (
                                            <p className="text-xs text-destructive mt-1">{errors.password}</p>
                                        ) : (
                                            <p className="text-xs text-muted-foreground mt-1">
                                                En az 8 karakter, büyük harf, küçük harf ve rakam içermelidir
                                            </p>
                                        )}
                                    </div>

                                    {/* Terms & Privacy Policy Checkbox */}
                                    <div className="pt-2">
                                        <button
                                            type="button"
                                            onClick={toggleAcceptTerms}
                                            className={`flex items-start gap-3 w-full text-left p-3 rounded-lg border transition-colors ${errors.acceptTerms
                                                ? "border-destructive bg-destructive/5"
                                                : formData.acceptTerms
                                                    ? "border-primary bg-primary/5"
                                                    : "border-border hover:border-muted-foreground/50"
                                                }`}
                                        >
                                            <div
                                                className={`flex-shrink-0 w-5 h-5 rounded border flex items-center justify-center transition-colors ${formData.acceptTerms
                                                    ? "bg-primary border-primary"
                                                    : "border-muted-foreground/50"
                                                    }`}
                                            >
                                                {formData.acceptTerms ? (
                                                    <Check className="h-3 w-3 text-white" />
                                                ) : (
                                                    <Square className="h-3 w-3 text-transparent" />
                                                )}
                                            </div>
                                            <span className="text-sm leading-tight">
                                                {" "}
                                                <Link
                                                    href="/terms-of-service"
                                                    target="_blank"
                                                    className="text-primary hover:underline"
                                                    onClick={(e) => e.stopPropagation()}
                                                >
                                                    Kullanım Koşulları
                                                </Link>{" "}
                                                ve{" "}
                                                <Link
                                                    href="/privacy-policy"
                                                    target="_blank"
                                                    className="text-primary hover:underline"
                                                    onClick={(e) => e.stopPropagation()}
                                                >
                                                    Gizlilik Politikası
                                                </Link>&apos;nı kabul ediyorum
                                                <span className="text-destructive ml-1">*</span>
                                            </span>
                                        </button>
                                        {errors.acceptTerms && (
                                            <p className="text-xs text-destructive mt-1.5">
                                                {errors.acceptTerms}
                                            </p>
                                        )}
                                    </div>
                                </>
                            ) : (
                                <>
                                    <div>
                                        <label className="text-sm font-medium mb-1.5 block">
                                            Hedef Sektör
                                        </label>
                                        <div className="relative">
                                            <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                            <select
                                                className="flex h-10 w-full rounded-md border border-input bg-background pl-10 pr-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                                value={formData.targetIndustry}
                                                onChange={(e) =>
                                                    setFormData({
                                                        ...formData,
                                                        targetIndustry: e.target.value,
                                                    })
                                                }
                                            >
                                                <option value="">Sektör seçin</option>
                                                {INDUSTRIES.map((industry) => (
                                                    <option key={industry} value={industry}>
                                                        {industry}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>

                                    <div>
                                        <label className="text-sm font-medium mb-1.5 block">
                                            Deneyim Seviyesi
                                        </label>
                                        <div className="relative">
                                            <Target className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                            <select
                                                className="flex h-10 w-full rounded-md border border-input bg-background pl-10 pr-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                                value={formData.experienceLevel}
                                                onChange={(e) =>
                                                    setFormData({
                                                        ...formData,
                                                        experienceLevel: e.target.value,
                                                    })
                                                }
                                            >
                                                <option value="">Seviye seçin</option>
                                                {EXPERIENCE_LEVELS.map((level) => (
                                                    <option key={level.value} value={level.value}>
                                                        {level.label}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>

                                    <div>
                                        <label className="text-sm font-medium mb-1.5 block">
                                            Hayalinizdeki Şirket
                                        </label>
                                        <Input
                                            type="text"
                                            placeholder="Örn: Google, Apple, Microsoft"
                                            icon={<Building2 className="h-4 w-4" />}
                                            value={formData.dreamCompany}
                                            onChange={(e) =>
                                                setFormData({ ...formData, dreamCompany: e.target.value })
                                            }
                                        />
                                        <p className="text-xs text-muted-foreground mt-1">
                                            Bu tür şirketler için optimize etmenize yardımcı olacağız
                                        </p>
                                    </div>
                                </>
                            )}

                            <div className="flex gap-3 pt-2">
                                {step === 2 && (
                                    <Button
                                        type="button"
                                        variant="outline"
                                        className="flex-1"
                                        onClick={() => setStep(1)}
                                    >
                                        Geri
                                    </Button>
                                )}
                                <Button
                                    type="submit"
                                    variant="gradient"
                                    className="flex-1"
                                    disabled={isLoading || (step === 1 && !formData.acceptTerms)}
                                >
                                    {isLoading ? (
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    ) : null}
                                    {step === 1 ? "Devam Et" : "Hesap Oluştur"}
                                    <ArrowRight className="ml-2 h-4 w-4" />
                                </Button>
                            </div>
                        </form>

                        {/* Footer Links */}
                        <div className="mt-6 space-y-3">
                            <p className="text-center text-sm text-muted-foreground">
                                Zaten hesabın var mı?{" "}
                                <Link
                                    href="/auth/login"
                                    className="text-primary hover:underline font-medium"
                                >
                                    Giriş yap
                                </Link>
                            </p>

                            <p className="text-center text-xs text-muted-foreground">
                                Hesap oluşturarak, verilerinizin{" "}
                                <Link
                                    href="/privacy-policy"
                                    className="text-primary hover:underline"
                                    target="_blank"
                                >
                                    Gizlilik Politikamız
                                </Link>
                                da belirtildiği şekilde Google Gemini AI ile işlenmesini kabul ediyorsunuz.
                            </p>
                        </div>
                    </CardContent>
                </Card>
            </motion.div>
        </div>
    );
}


