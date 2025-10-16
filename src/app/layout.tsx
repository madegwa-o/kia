import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import Script from "next/script";
import "./globals.css";

import { ThemeProvider } from "@/components/theme-provider";
import { Header } from "@/components/header";
import { Suspense } from "react";
import { AuthProvider } from "@/components/auth-provider";
import { NotificationDisplay } from "@/components/notifications/notification-display";
import AuthErrorHandlerWrapper from "@/components/auth-error-handler-wrapper";
import MobileBottomNav from "@/components/MobileBottomNav";
import InstallPrompt from "@/components/InstallPrompt";

// -----------------
// Font Configuration
// -----------------
const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

// -----------------
// Viewport (Next.js 15+)
// -----------------
export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
    themeColor: [
        { media: "(prefers-color-scheme: light)", color: "#fdfeff" },
        { media: "(prefers-color-scheme: dark)", color: "#0e0e0e" },
    ],
    colorScheme: "light dark",
};

// -----------------
// Metadata
// -----------------
export const metadata: Metadata = {
    metadataBase: new URL("https://kia.aistartupclub.com"),

    title: {
        default: "Kia — Smarter Care Starts with Kia",
        template: "%s | Kia",
    },
    description:
        "Smarter Care Starts with Kia. Your AI health assistant for fast, secure, and accurate diagnosis through conversation and image analysis.",

    applicationName: "Kia",
    generator: "Next.js",
    manifest: "/manifest.json",
    keywords: [
        "AI health assistant",
        "medical diagnosis",
        "symptom checker",
        "healthcare AI",
        "Kia app",
        "AI medical chat",
        "digital health",
        "telemedicine",
    ],
    authors: [
        {
            name: "Oscar Madegwa",
            url: "https://madegwa.pages.dev",
        },
    ],
    creator: "Oscar Madegwa",
    publisher: "Kia Health Technologies",

    // -----------------
    // Icons
    // -----------------
    icons: {
        icon: [
            { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
            { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
        ],
        apple: "/apple-touch-icon.png",
        other: [
            {
                rel: "mask-icon",
                url: "/android-chrome-192x192.png",
                color: "#1BA1E3",
            },
        ],
    },

    // -----------------
    // Open Graph
    // -----------------
    openGraph: {
        type: "website",
        url: "https://kia.aistartupclub.com/",
        title: "Kia — Smarter Care Starts with Kia",
        description:
            "Get instant medical insights through AI. Kia helps you understand your symptoms, analyze medical images, and connect with the right healthcare professionals.",
        siteName: "Kia",
        images: [
            {
                url: "https://kia.aistartupclub.com/logo.png",
                width: 1200,
                height: 630,
                alt: "Kia - AI Health Assistant",
            },
        ],
    },

    // -----------------
    // Twitter Card
    // -----------------
    twitter: {
        card: "summary_large_image",
        title: "Kia — Smarter Care Starts with Kia",
        description:
            "Your AI health assistant for fast, accurate, and secure diagnosis through chat and image analysis.",
        images: ["https://kia.aistartupclub.com/logo.png"],
        creator: "@kia_health",
    },

    // -----------------
    // Additional Metadata
    // -----------------
    category: "healthcare",
    alternates: {
        canonical: "https://kia.aistartupclub.com/",
    },
    appleWebApp: {
        capable: true,
        title: "Kia",
        statusBarStyle: "default",
    },
    formatDetection: { telephone: false },
};

// -----------------
// Root Layout
// -----------------
export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" dir="ltr" suppressHydrationWarning>
        <body className={`font-sans ${geistSans.variable} ${geistMono.variable}`}>
        <AuthProvider>
            <ThemeProvider defaultTheme="system" storageKey="kia-theme">
                <Suspense fallback={null}>
                    <Header />
                    {children}
                    <Analytics />
                </Suspense>

                <NotificationDisplay />
                <AuthErrorHandlerWrapper />
                <InstallPrompt />
                <MobileBottomNav />
            </ThemeProvider>
        </AuthProvider>

        {/* JSON-LD Structured Data for SEO */}
        <Script
            id="structured-data"
            type="application/ld+json"
            dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                    "@context": "https://schema.org",
                    "@type": "SoftwareApplication",
                    name: "Kia",
                    applicationCategory: "HealthApplication",
                    operatingSystem: "Web",
                    description:
                        "AI-powered health assistant that helps users understand symptoms and connect with care providers.",
                    url: "https://kia.aistartupclub.com",
                    creator: {
                        "@type": "Organization",
                        name: "Kia Health Technologies",
                    },
                    offers: {
                        "@type": "Offer",
                        price: "0",
                        priceCurrency: "USD",
                    },
                }),
            }}
        />
        </body>
        </html>
    );
}
