import { redirect } from "next/navigation";
import { requireAuth, getFullUser } from "@/lib/auth/server";
import { DashboardClient } from "./client";
import { connectToDatabase } from "@/lib/db/mongoose";
import { ScanHistory } from "@/lib/db/models/scan.model";
import { formatRelativeTime } from "@/lib/utils";

export default async function DashboardPage() {
    const sessionUser = await requireAuth();

    // Check onboarding
    if (!sessionUser.onboardingCompleted) {
        redirect("/onboarding");
    }

    // Get full user data
    const user = await getFullUser(sessionUser.id);
    if (!user) {
        redirect("/auth/login");
    }

    // Doğrudan masterCvUrl kullan - veritabanında tam URL var
    let cvUrl = user.masterCvUrl;
    console.log("Using CV URL from database:", cvUrl);

    // Get recent scans
    await connectToDatabase();
    const recentScans = await ScanHistory.find({ userId: sessionUser.id })
        .sort({ createdAt: -1 })
        .limit(5)
        .lean();

    // Calculate remaining scans
    const maxScans = parseInt(process.env.RATE_LIMIT_MAX_SCANS_PER_DAY || "5");
    const remaining = Math.max(0, maxScans - (user.dailyScansCount || 0));

    return (
        <DashboardClient
            user={{
                id: user._id.toString(),
                name: user.name,
                email: user.email,
                image: user.image,
                cvUrl: cvUrl,
                cvFileName: "My CV",
                cvUpdatedAt: user.masterCvUploadedAt
                    ? formatRelativeTime(user.masterCvUploadedAt.toISOString())
                    : undefined,
                profile: user.profile,
                dailyScansRemaining: remaining,
                totalScans: user.totalScansUsed || 0,
            }}
            recentScans={recentScans.map((scan) => ({
                id: scan._id.toString(),
                jobTitle: scan.jobTitle,
                companyName: scan.companyName,
                score: scan.analysis.overallScore,
                createdAt: scan.createdAt.toISOString(),
            }))}
        />
    );
}
