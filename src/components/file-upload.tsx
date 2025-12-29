"use client";

import React, { useCallback, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import {
    Upload,
    FileText,
    X,
    CheckCircle,
    AlertCircle,
    Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface FileUploadProps {
    onFileSelect: (file: File) => void;
    onUpload?: (file: File) => Promise<void>;
    accept?: string;
    maxSize?: number; // in MB
    isUploading?: boolean;
    uploadProgress?: number;
    error?: string;
    success?: boolean;
    className?: string;
}

export function FileUpload({
    onFileSelect,
    onUpload,
    accept = ".pdf",
    maxSize = 10,
    isUploading = false,
    uploadProgress,
    error,
    success,
    className,
}: FileUploadProps) {
    const [isDragOver, setIsDragOver] = useState(false);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [localError, setLocalError] = useState<string | null>(null);

    const validateFile = (file: File): boolean => {
        // Check file type
        if (!file.name.toLowerCase().endsWith(".pdf")) {
            setLocalError("Only PDF files are accepted");
            return false;
        }

        // Check file size
        if (file.size > maxSize * 1024 * 1024) {
            setLocalError(`File size must be less than ${maxSize}MB`);
            return false;
        }

        setLocalError(null);
        return true;
    };

    const handleFile = useCallback(
        (file: File) => {
            if (validateFile(file)) {
                setSelectedFile(file);
                onFileSelect(file);
            }
        },
        [onFileSelect]
    );

    const handleDrop = useCallback(
        (e: React.DragEvent<HTMLDivElement>) => {
            e.preventDefault();
            setIsDragOver(false);

            const file = e.dataTransfer.files[0];
            if (file) {
                handleFile(file);
            }
        },
        [handleFile]
    );

    const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragOver(true);
    }, []);

    const handleDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragOver(false);
    }, []);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            handleFile(file);
        }
    };

    const clearFile = () => {
        setSelectedFile(null);
        setLocalError(null);
    };

    const displayError = error || localError;

    return (
        <div className={cn("w-full", className)}>
            <div
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                className={cn(
                    "relative border-2 border-dashed rounded-xl transition-all duration-300 cursor-pointer",
                    isDragOver
                        ? "border-primary bg-primary/10 scale-[1.02]"
                        : "border-muted-foreground/25 hover:border-primary/50 hover:bg-muted/50",
                    displayError && "border-destructive bg-destructive/5",
                    success && "border-emerald-500 bg-emerald-500/5",
                    isUploading && "pointer-events-none"
                )}
            >
                <input
                    type="file"
                    accept={accept}
                    onChange={handleInputChange}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    disabled={isUploading}
                />

                <div className="p-8 flex flex-col items-center justify-center text-center">
                    <AnimatePresence mode="wait">
                        {isUploading ? (
                            <motion.div
                                key="uploading"
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                className="flex flex-col items-center"
                            >
                                <div className="relative mb-4">
                                    <Loader2 className="h-12 w-12 text-primary animate-spin" />
                                    {uploadProgress !== undefined && (
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <span className="text-xs font-medium">{uploadProgress}%</span>
                                        </div>
                                    )}
                                </div>
                                <p className="font-medium">Uploading & Analyzing...</p>
                                <p className="text-sm text-muted-foreground mt-1">
                                    Our AI is extracting your profile
                                </p>
                            </motion.div>
                        ) : success ? (
                            <motion.div
                                key="success"
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                className="flex flex-col items-center"
                            >
                                <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ type: "spring", duration: 0.5 }}
                                >
                                    <CheckCircle className="h-12 w-12 text-emerald-500 mb-4" />
                                </motion.div>
                                <p className="font-medium text-emerald-600">Upload Successful!</p>
                                <p className="text-sm text-muted-foreground mt-1">
                                    Your profile has been created
                                </p>
                            </motion.div>
                        ) : selectedFile ? (
                            <motion.div
                                key="selected"
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                className="flex flex-col items-center"
                            >
                                <div className="relative mb-4">
                                    <div className="p-4 rounded-xl bg-primary/10">
                                        <FileText className="h-10 w-10 text-primary" />
                                    </div>
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            clearFile();
                                        }}
                                        className="absolute -top-2 -right-2 p-1 rounded-full bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                    >
                                        <X className="h-3 w-3" />
                                    </button>
                                </div>
                                <p className="font-medium truncate max-w-[200px]">
                                    {selectedFile.name}
                                </p>
                                <p className="text-sm text-muted-foreground mt-1">
                                    {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
                                </p>
                                {onUpload && (
                                    <Button
                                        variant="gradient"
                                        className="mt-4"
                                        onClick={async (e) => {
                                            e.stopPropagation();
                                            await onUpload(selectedFile);
                                        }}
                                    >
                                        Upload & Analyze
                                    </Button>
                                )}
                            </motion.div>
                        ) : (
                            <motion.div
                                key="empty"
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                className="flex flex-col items-center"
                            >
                                <motion.div
                                    className="p-4 rounded-xl bg-muted mb-4"
                                    animate={{ y: [0, -5, 0] }}
                                    transition={{ duration: 2, repeat: Infinity }}
                                >
                                    <Upload className="h-10 w-10 text-muted-foreground" />
                                </motion.div>
                                <p className="font-medium">
                                    {isDragOver ? "Drop your CV here!" : "Upload your CV"}
                                </p>
                                <p className="text-sm text-muted-foreground mt-1">
                                    Drag & drop or click to browse
                                </p>
                                <p className="text-xs text-muted-foreground mt-2">
                                    PDF only • Max {maxSize}MB
                                </p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>

            {/* Error Message */}
            <AnimatePresence>
                {displayError && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="flex items-center gap-2 mt-2 text-destructive"
                    >
                        <AlertCircle className="h-4 w-4" />
                        <p className="text-sm">{displayError}</p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}


