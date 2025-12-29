"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Maximize2,
    Minimize2,
    FileText,
    Loader2,
    AlertCircle,
    X,
    Download,
    Eye,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface PDFViewerProps {
    url: string;
    fileName?: string;
    className?: string;
    showToolbar?: boolean;
    initialScale?: number;
    onClose?: () => void;
}

export function PDFViewer({
    url,
    fileName = "CV Document",
    className,
    showToolbar = true,
    onClose,
}: PDFViewerProps) {
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [isFullscreen, setIsFullscreen] = useState(false);

    const toggleFullscreen = () => {
        setIsFullscreen(!isFullscreen);
    };

    const handleDownload = () => {
        window.open(url, "_blank");
    };

    const handleLoad = () => {
        setIsLoading(false);
        setError(null);
    };

    const handleError = () => {
        // Obje yüklenemezse fallback'e düşmesi için
        setIsLoading(false);
        // Not: <object> etiketi onError'ı her zaman güvenilir tetiklemeyebilir,
        // bu yüzden içerik fallback olarak render edilir.
    };

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className={cn(
                    "flex flex-col bg-card border rounded-xl overflow-hidden",
                    isFullscreen && "fixed inset-4 z-50 shadow-2xl",
                    className
                )}
            >
                {/* Toolbar */}
                {showToolbar && (
                    <div className="flex items-center justify-between px-4 py-3 border-b bg-muted/50">
                        <div className="flex items-center gap-2">
                            <FileText className="h-4 w-4 text-primary" />
                            <span className="font-medium text-sm truncate max-w-[200px] sm:max-w-md">
                                {fileName}
                            </span>
                        </div>

                        <div className="flex items-center gap-1">
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={handleDownload}
                                className="h-8 w-8 sm:w-auto px-0 sm:px-3 text-xs"
                                title="İndir"
                            >
                                <Download className="h-4 w-4 sm:mr-2" />
                                <span className="hidden sm:inline">İndir</span>
                            </Button>

                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={toggleFullscreen}
                                className="h-8 w-8"
                                title={isFullscreen ? "Küçült" : "Tam Ekran"}
                            >
                                {isFullscreen ? (
                                    <Minimize2 className="h-4 w-4" />
                                ) : (
                                    <Maximize2 className="h-4 w-4" />
                                )}
                            </Button>

                            {(isFullscreen || onClose) && (
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={onClose || toggleFullscreen}
                                    className="h-8 w-8 hover:bg-destructive/10 hover:text-destructive"
                                    title="Kapat"
                                >
                                    <X className="h-4 w-4" />
                                </Button>
                            )}
                        </div>
                    </div>
                )}

                {/* PDF Container */}
                <div
                    className={cn(
                        "flex-1 relative bg-muted/30 flex items-center justify-center isolate", // isolate eklendi
                        isFullscreen ? "h-[calc(100vh-60px)]" : "h-[600px]"
                    )}
                >
                    {/* Native Object */}
                    <object
                        data={url}
                        type="application/pdf"
                        className="w-full h-full block relative z-10"
                        onLoad={handleLoad}
                        onError={handleError}
                    >
                        {/* Fallback Content (if PDF not supported or failed) */}
                        <div className="flex flex-col items-center justify-center h-full p-6 text-center bg-background absolute inset-0 z-0">
                            <FileText className="h-12 w-12 text-muted-foreground mb-3" />
                            <p className="text-lg font-medium mb-2">Önizleme Görüntülenemiyor</p>
                            <p className="text-sm text-muted-foreground mb-4 max-w-xs mx-auto">
                                Tarayıcınız bu PDF'i doğrudan görüntüleyemiyor olabilir.
                            </p>
                            <Button onClick={handleDownload} variant="default" className="gap-2">
                                <Download className="h-4 w-4" />
                                Dosyayı İndir
                            </Button>
                        </div>
                    </object>
                </div>
            </motion.div>
        </AnimatePresence>
    );
}

// Mini Preview Card for Dashboard
interface PDFPreviewCardProps {
    url: string;
    fileName?: string;
    lastUpdated?: string;
    onViewFull?: () => void;
    onUpdate?: () => void;
    className?: string;
}

export function PDFPreviewCard({
    url,
    fileName = "My CV",
    lastUpdated,
    onViewFull,
    onUpdate,
    className,
}: PDFPreviewCardProps) {
    const [hasError, setHasError] = useState(false);

    // URL validasyonu
    const isValidUrl = url && url.trim() !== "" && (url.startsWith("http") || url.startsWith("blob:"));

    if (!isValidUrl || hasError) {
        return (
            <div className={cn("bg-card border rounded-xl overflow-hidden", className)}>
                <div className="flex items-center justify-between px-4 py-3 border-b bg-muted/30">
                    <div className="flex items-center gap-2">
                        <FileText className="h-4 w-4 text-muted-foreground" />
                        <span className="font-medium text-sm">CV Belgesi</span>
                    </div>
                </div>
                <div className="p-8 flex flex-col items-center justify-center text-center">
                    <AlertCircle className="h-8 w-8 text-destructive/50 mb-2" />
                    <p className="text-sm text-muted-foreground mb-4">Önizleme yüklenemedi</p>
                    {onUpdate && (
                        <Button variant="outline" size="sm" onClick={onUpdate}>
                            Yeniden Yükle
                        </Button>
                    )}
                </div>
            </div>
        );
    }

    return (
        <div
            className={cn(
                "group bg-card border rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer", // cursor-pointer eklendi
                className
            )}
            onClick={onViewFull} // Tıklama artık tüm karta uygulanıyor
        >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b bg-gradient-to-r from-primary/5 to-purple-500/5 group-hover:from-primary/10 group-hover:to-purple-500/10 transition-colors">
                <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-lg bg-primary/10 text-primary">
                        <FileText className="h-4 w-4" />
                    </div>
                    <div>
                        <p className="font-medium text-sm truncate max-w-[150px]">{fileName}</p>
                        {lastUpdated && (
                            <p className="text-[10px] text-muted-foreground">
                                {lastUpdated}
                            </p>
                        )}
                    </div>
                </div>
                {onUpdate && (
                    <Button
                        variant="ghost"
                        size="sm"
                        className="h-7 text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                        onClick={(e) => {
                            e.stopPropagation();
                            onUpdate();
                        }}
                    >
                        Güncelle
                    </Button>
                )}
            </div>

            {/* Preview Area */}
            <div className="relative h-48 bg-muted/20 overflow-hidden">
                {/* Native Object for Preview - pointer-events-none ile etkileşimi engelliyoruz ki tıklama üst karta geçsin */}
                <object
                    data={`${url}#view=FitH&toolbar=0&navpanes=0&scrollbar=0`}
                    type="application/pdf"
                    className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity pointer-events-none"
                    tabIndex={-1}
                >
                    {/* Fallback görseli */}
                    <div className="flex items-center justify-center h-full bg-muted/10 w-full">
                        <FileText className="h-12 w-12 text-muted-foreground/30" />
                    </div>
                </object>

                {/* Overlay Gradient & Action */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end justify-center pb-6 z-20 pointer-events-none">
                    <div className="flex items-center gap-2 text-white bg-black/40 backdrop-blur-md px-4 py-2 rounded-full transform translate-y-4 group-hover:translate-y-0 transition-transform">
                        <Eye className="h-4 w-4" />
                        <span className="text-sm font-medium">Büyüt</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

// Full Screen Modal Viewer
interface PDFViewerModalProps {
    url: string;
    fileName?: string;
    isOpen: boolean;
    onClose: () => void;
}

export function PDFViewerModal({
    url,
    fileName,
    isOpen,
    onClose,
}: PDFViewerModalProps) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            {/* Backdrop */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                onClick={onClose}
            />

            {/* Modal */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="relative z-10 w-full max-w-5xl h-[90vh] bg-background rounded-2xl shadow-2xl overflow-hidden flex flex-col"
            >
                <div className="flex-1 overflow-hidden relative">
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={onClose}
                        className="absolute right-4 top-4 z-50 bg-background/50 hover:bg-destructive hover:text-white rounded-full"
                    >
                        <X className="h-5 w-5" />
                    </Button>
                    <PDFViewer
                        url={url}
                        fileName={fileName}
                        onClose={onClose}
                        className="h-full border-0 rounded-none bg-transparent"
                    />
                </div>
            </motion.div>
        </div>
    );
}
