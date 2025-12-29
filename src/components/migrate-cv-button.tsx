"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Loader2, RefreshCw } from "lucide-react";

export function MigrateCVButton() {
    const [isLoading, setIsLoading] = useState(false);

    const handleMigrate = async () => {
        setIsLoading(true);
        try {
            const response = await fetch("/api/cv/migrate", {
                method: "POST",
            });

            const data = await response.json();

            if (response.ok) {
                alert(data.message || "CV migrated successfully! The page will refresh.");
                // Refresh the page
                window.location.reload();
            } else {
                alert(`Migration failed: ${data.error || "Unknown error"}`);
            }
        } catch (error) {
            alert("An error occurred while migrating your CV");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Button
            onClick={handleMigrate}
            disabled={isLoading}
            variant="outline"
            size="sm"
            className="gap-2"
        >
            {isLoading ? (
                <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Migrating...
                </>
            ) : (
                <>
                    <RefreshCw className="h-4 w-4" />
                    Fix CV Display
                </>
            )}
        </Button>
    );
}
