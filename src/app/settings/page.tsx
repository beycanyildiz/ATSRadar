import { requireAuth, getFullUser } from "@/lib/auth/server";
import { redirect } from "next/navigation";
import { SettingsClient } from "./client";

export default async function SettingsPage() {
    const sessionUser = await requireAuth();
    const user = await getFullUser(sessionUser.id);

    if (!user) {
        redirect("/auth/login");
    }

    return (
        <SettingsClient
            user={{
                id: user._id.toString(),
                name: user.name,
                email: user.email,
                image: user.image,
                profileImage: user.profileImage,
                profile: user.profile,
                masterCvUploadedAt: user.masterCvUploadedAt?.toISOString(),
            }}
        />
    );
}
