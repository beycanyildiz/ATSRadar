import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import { CookieConsent } from "@/components/cookie-consent";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

// ===========================================
// SEO: Global Metadata Configuration
// ===========================================
export const metadata: Metadata = {
  // Dynamic Title Template
  title: {
    template: "%s | ATS Radar - CV Optimizasyonu",
    default: "ATS Radar | Ücretsiz AI CV Analizi ve ATS Uyumluluk Kontrolü",
  },

  // Meta Description
  description:
    "CV'niz radara takılmasın, mülakata dönüşsün! ATS Radar ile özgeçmişinizi ATS sistemlerine uygun hale getirin. Ücretsiz AI destekli analiz, anahtar kelime kontrolü ve kişiselleştirilmiş öneriler.",

  // Target Keywords
  keywords: [
    "ücretsiz ATS kontrolü",
    "CV optimizasyonu",
    "ATS uyumlu CV",
    "özgeçmiş analizi",
    "AI CV değerlendirme",
    "iş başvurusu",
    "mülakat",
    "kariyer",
    "free ATS check",
    "resume scanner",
    "CV analyzer",
  ],

  // Authors & Creator
  authors: [{ name: "ATS Radar", url: "https://ATS Radar.app" }],
  creator: "ATS Radar",
  publisher: "ATS Radar",

  // Robots
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  // Canonical URL
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "https://ATS Radar.app"),
  alternates: {
    canonical: "/",
  },

  // Open Graph (Facebook, LinkedIn)
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: "/",
    siteName: "ATS Radar",
    title: "ATS Radar | CV'niz Radara Takılmasın, Mülakata Dönüşsün",
    description:
      "Ücretsiz AI destekli CV analizi ile ATS puanınızı öğrenin. Kişiselleştirilmiş öneriler alın, daha fazla mülakat kazanın!",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "ATS Radar - CV Optimizasyonu",
        type: "image/png",
      },
    ],
  },

  // Twitter Cards
  twitter: {
    card: "summary_large_image",
    title: "ATS Radar | Ücretsiz AI CV Analizi",
    description:
      "CV'niz radara takılmasın! ATS Radar ile özgeçmişinizi optimize edin, daha fazla mülakat kazanın.",
    images: ["/og-image.png"],
    creator: "@ATS Radar",
    site: "@ATS Radar",
  },

  // App Info
  applicationName: "ATS Radar",
  category: "Career Tools",

  // Verification (add your IDs when ready)
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    // yandex: "yandex-verification-id",
    // bing: "bing-verification-id",
  },

  // Icons
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/icon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },

  // Manifest
  manifest: "/manifest.json",
};

// Viewport Configuration
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0f" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

// ===========================================
// JSON-LD Structured Data
// ===========================================
function JsonLdSchema() {
  const softwareAppSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "ATS Radar",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web Browser",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "TRY",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      ratingCount: "10000",
      bestRating: "5",
      worstRating: "1",
    },
    description:
      "CV'niz radara takılmasın, mülakata dönüşsün! Ücretsiz AI destekli ATS analizi ve CV optimizasyonu.",
    url: "https://atsradar.app",
    image: "https://atsradar.app/og-image.png",
    author: {
      "@type": "Organization",
      name: "ATS Radar",
      url: "https://atsradar.app",
    },
    featureList: [
      "ATS Uyumluluk Puanı",
      "Anahtar Kelime Analizi",
      "AI Destekli Öneriler",
      "CV Optimizasyonu",
      "Kariyer Chatbot Asistanı",
    ],
  };

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "ATS Radar",
    url: "https://atsradar.app",
    logo: "https://atsradar.app/logo.png",
    sameAs: [
      "https://twitter.com/atsradar",
      "https://linkedin.com/company/atsradar",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: "support@atsradar.app",
    },
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "ATS Radar",
    url: "https://atsradar.app",
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: "https://atsradar.app/search?q={search_term_string}",
      },
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(softwareAppSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteSchema),
        }}
      />
    </>
  );
}

// ===========================================
// Root Layout
// ===========================================
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr" className="dark">
      <head>
        <JsonLdSchema />
      </head>
      <body className={inter.className}>
        <Providers>
          {children}
          <CookieConsent />
        </Providers>
      </body>
    </html>
  );
}


