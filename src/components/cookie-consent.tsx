"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Cookie, X, Shield, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";

type ConsentChoice = "accepted" | "declined" | "pending";

interface CookieConsentProps {
    className?: string;
}

export function CookieConsent({ className }: CookieConsentProps) {
    const [consentStatus, setConsentStatus] = useState<ConsentChoice>("pending");
    const [isVisible, setIsVisible] = useState(false);
    const [showDetails, setShowDetails] = useState(false);

    useEffect(() => {
        // Check if consent has already been given
        const storedConsent = localStorage.getItem("cookie-consent");
        if (storedConsent) {
            setConsentStatus(storedConsent as ConsentChoice);
        } else {
            // Show banner after a short delay for better UX
            const timer = setTimeout(() => {
                setIsVisible(true);
            }, 1500);
            return () => clearTimeout(timer);
        }
    }, []);

    const handleAccept = () => {
        localStorage.setItem("cookie-consent", "accepted");
        localStorage.setItem("cookie-consent-date", new Date().toISOString());
        setConsentStatus("accepted");
        setIsVisible(false);

        // Enable analytics (if you have Google Analytics)
        if (typeof window !== "undefined" && (window as any).gtag) {
            (window as any).gtag("consent", "update", {
                analytics_storage: "granted",
            });
        }
    };

    const handleDecline = () => {
        localStorage.setItem("cookie-consent", "declined");
        localStorage.setItem("cookie-consent-date", new Date().toISOString());
        setConsentStatus("declined");
        setIsVisible(false);

        // Disable analytics
        if (typeof window !== "undefined" && (window as any).gtag) {
            (window as any).gtag("consent", "update", {
                analytics_storage: "denied",
            });
        }
    };

    const handleClose = () => {
        setIsVisible(false);
    };

    // Don't render if already consented
    if (consentStatus !== "pending" || !isVisible) {
        return null;
    }

    return (
        <AnimatePresence>
            <motion.div
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 100, opacity: 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className={`fixed bottom-0 left-0 right-0 z-50 p-4 ${className}`}
            >
                <div className="container mx-auto max-w-4xl">
                    <div className="bg-card border rounded-2xl shadow-2xl overflow-hidden">
                        {/* Main Banner */}
                        <div className="p-6">
                            <div className="flex items-start gap-4">
                                {/* Icon */}
                                <div className="flex-shrink-0 p-3 rounded-xl bg-primary/10">
                                    <Cookie className="h-6 w-6 text-primary" />
                                </div>

                                {/* Content */}
                                <div className="flex-1">
                                    <h3 className="font-semibold text-lg mb-2">
                                        We Value Your Privacy 🍪
                                    </h3>
                                    <p className="text-muted-foreground text-sm mb-4">
                                        We use cookies to enhance your browsing experience, analyze site
                                        traffic, and personalize content. By clicking "Accept All", you
                                        consent to our use of cookies.
                                    </p>

                                    {/* Quick Links */}
                                    <div className="flex flex-wrap items-center gap-4 text-sm mb-4">
                                        <Link
                                            href="/cookie-policy"
                                            className="text-primary hover:underline"
                                        >
                                            Cookie Policy
                                        </Link>
                                        <Link
                                            href="/privacy-policy"
                                            className="text-primary hover:underline"
                                        >
                                            Privacy Policy
                                        </Link>
                                        <button
                                            onClick={() => setShowDetails(!showDetails)}
                                            className="text-primary hover:underline"
                                        >
                                            {showDetails ? "Hide Details" : "Show Details"}
                                        </button>
                                    </div>

                                    {/* Cookie Details */}
                                    <AnimatePresence>
                                        {showDetails && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                className="mb-4 space-y-3"
                                            >
                                                {/* Essential Cookies */}
                                                <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                                                    <Shield className="h-5 w-5 text-emerald-500 mt-0.5" />
                                                    <div>
                                                        <div className="flex items-center gap-2">
                                                            <span className="font-medium text-sm">
                                                                Essential Cookies
                                                            </span>
                                                            <span className="px-2 py-0.5 rounded text-xs bg-emerald-500/10 text-emerald-500">
                                                                Always Active
                                                            </span>
                                                        </div>
                                                        <p className="text-xs text-muted-foreground mt-1">
                                                            Required for authentication, security, and basic site
                                                            functionality. Cannot be disabled.
                                                        </p>
                                                    </div>
                                                </div>

                                                {/* Analytics Cookies */}
                                                <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                                                    <BarChart3 className="h-5 w-5 text-blue-500 mt-0.5" />
                                                    <div>
                                                        <div className="flex items-center gap-2">
                                                            <span className="font-medium text-sm">
                                                                Analytics Cookies
                                                            </span>
                                                            <span className="px-2 py-0.5 rounded text-xs bg-blue-500/10 text-blue-500">
                                                                Optional
                                                            </span>
                                                        </div>
                                                        <p className="text-xs text-muted-foreground mt-1">
                                                            Help us understand how you use our site so we can
                                                            improve your experience.
                                                        </p>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>

                                    {/* Action Buttons */}
                                    <div className="flex flex-wrap items-center gap-3">
                                        <Button onClick={handleAccept} variant="gradient" size="sm">
                                            Accept All
                                        </Button>
                                        <Button onClick={handleDecline} variant="outline" size="sm">
                                            Essential Only
                                        </Button>
                                    </div>
                                </div>

                                {/* Close Button */}
                                <button
                                    onClick={handleClose}
                                    className="flex-shrink-0 p-2 rounded-lg hover:bg-muted transition-colors"
                                    aria-label="Close cookie banner"
                                >
                                    <X className="h-5 w-5 text-muted-foreground" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>
        </AnimatePresence>
    );
}

// Hook to check cookie consent status
export function useCookieConsent() {
    const [hasConsent, setHasConsent] = useState<boolean | null>(null);

    useEffect(() => {
        const consent = localStorage.getItem("cookie-consent");
        setHasConsent(consent === "accepted");
    }, []);

    return {
        hasConsent,
        isAnalyticsEnabled: hasConsent === true,
    };
}


