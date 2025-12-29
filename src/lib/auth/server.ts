import { getServerSession } from "next-auth";
import { authOptions } from "./auth-options";
import { redirect } from "next/navigation";
import { connectToDatabase } from "@/lib/db/mongoose";
import { User, IUser } from "@/lib/db/models/user.model";

/**
 * Server-side authentication utilities
 */

export type SessionUser = {
    id: string;
    email: string;
    name: string;
    image?: string;
    onboardingCompleted: boolean;
};

/**
 * Get the current session (server-side)
 */
export async function getSession() {
    return await getServerSession(authOptions);
}

/**
 * Get the current user from session
 */
export async function getCurrentUser(): Promise<SessionUser | null> {
    const session = await getSession();
    return session?.user ?? null;
}

/**
 * Require authentication - redirects to login if not authenticated
 */
export async function requireAuth(): Promise<SessionUser> {
    const user = await getCurrentUser();

    if (!user) {
        redirect("/auth/login");
    }

    return user;
}

/**
 * Require onboarding completion - redirects to onboarding if not completed
 */
export async function requireOnboarding(): Promise<SessionUser> {
    const user = await requireAuth();

    if (!user.onboardingCompleted) {
        redirect("/onboarding");
    }

    return user;
}

/**
 * Get full user data from database
 */
export async function getFullUser(userId: string): Promise<IUser | null> {
    await connectToDatabase();

    // Check if userId is a valid MongoDB ObjectId
    if (!userId || !userId.match(/^[0-9a-fA-F]{24}$/)) {
        console.error(`Invalid userId format in getFullUser: ${userId}`);
        return null;
    }

    return await User.findById(userId).lean();
}

/**
 * Get full user by email
 */
export async function getUserByEmail(email: string): Promise<IUser | null> {
    await connectToDatabase();
    return await User.findOne({ email: email.toLowerCase() }).lean();
}

/**
 * Update user profile
 */
export async function updateUserProfile(
    userId: string,
    updates: Partial<IUser>
): Promise<IUser | null> {
    await connectToDatabase();
    return await User.findByIdAndUpdate(userId, updates, { new: true }).lean();
}

/**
 * Check and reset daily scan count
 */
export async function checkAndUpdateScanLimit(userId: string): Promise<{
    allowed: boolean;
    remaining: number;
    resetTime?: Date;
}> {
    await connectToDatabase();

    const user = await User.findById(userId);
    if (!user) {
        return { allowed: false, remaining: 0 };
    }

    const now = new Date();
    const lastScan = user.lastScanDate;
    const maxScans = parseInt(process.env.RATE_LIMIT_MAX_SCANS_PER_DAY || "5");

    // Check if it's a new day
    if (!lastScan || !isSameDay(now, lastScan)) {
        // Reset daily count
        user.dailyScansCount = 0;
        user.lastScanDate = now;
    }

    if (user.dailyScansCount >= maxScans) {
        const resetTime = new Date(now);
        resetTime.setDate(resetTime.getDate() + 1);
        resetTime.setHours(0, 0, 0, 0);

        return {
            allowed: false,
            remaining: 0,
            resetTime,
        };
    }

    // Increment count
    user.dailyScansCount += 1;
    user.totalScansUsed += 1;
    user.lastScanDate = now;
    await user.save();

    return {
        allowed: true,
        remaining: maxScans - user.dailyScansCount,
    };
}

/**
 * Helper to check if two dates are the same day
 */
function isSameDay(date1: Date, date2: Date): boolean {
    return (
        date1.getFullYear() === date2.getFullYear() &&
        date1.getMonth() === date2.getMonth() &&
        date1.getDate() === date2.getDate()
    );
}

