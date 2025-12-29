"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Trash2, Loader2 } from "lucide-react";

export function DeleteCVButton({ onDeleted }: { onDeleted?: () => void }) {
    const [isLoading, setIsLoading] = useState(false);

    const handleDelete = async () => {
        if (!confirm("CV'nizi silmek istediğinizden emin misiniz? Sonra tekrar yüklemeniz gerekecek.")) {
            return;
        }

        setIsLoading(true);
        try {
            const response = await fetch("/api/cv/delete", {
                method: "DELETE",
            });

            const data = await response.json();

            if (response.ok) {
                alert("CV silindi! Şimdi yeni CV'nizi yükleyebilirsiniz.");
                if (onDeleted) {
                    onDeleted();
                } else {
                    window.location.reload();
                }
            } else {
                alert(`Silme başarısız: ${data.error || "Bilinmeyen hata"}`);
            }
        } catch (error) {
            alert("CV silinirken bir hata oluştu");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Button
            onClick={handleDelete}
            disabled={isLoading}
            variant="destructive"
            size="sm"
            className="gap-2"
        >
            {isLoading ? (
                <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Siliniyor...
                </>
            ) : (
                <>
                    <Trash2 className="h-4 w-4" />
                    CV'yi Sil ve Yeniden Yükle
                </>
            )}
        </Button>
    );
}
