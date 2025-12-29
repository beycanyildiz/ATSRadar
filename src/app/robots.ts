import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://ATSRadar.app";

    return {
        rules: [
            {
                userAgent: "*",
                allow: "/",
                disallow: [
                    "/api/",
                    "/dashboard/",
                    "/onboarding/",
                    "/settings/",
                    "/auth/forgot-password",
                    "/auth/reset-password",
                    "/_next/",
                    "/admin/",
                ],
            },
            {
                userAgent: "Googlebot",
                allow: "/",
                disallow: ["/api/", "/dashboard/", "/onboarding/"],
            },
        ],
        sitemap: `${baseUrl}/sitemap.xml`,
        host: baseUrl,
    };
}

