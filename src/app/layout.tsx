import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Header } from "@/components/header"
import { Suspense } from "react"
import { AuthProvider } from "@/components/auth-provider";
import { NotificationDisplay } from "@/components/notifications/notification-display";
import AuthErrorHandlerWrapper from "@/components/auth-error-handler-wrapper";
import MobileBottomNav from "@/components/MobileBottomNav";
import InstallPrompt from "@/components/InstallPrompt";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
    title: "Kia - AI Health Assistant",
    description: "Conversational AI agent for health diagnosis and medical guidance",
    generator: "v0.app",
}

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode
}>) {
    return (
        <html lang="en" suppressHydrationWarning>
        <body className={`font-sans ${geistSans.variable} ${geistMono.variable}`}>
        <AuthProvider>
                <ThemeProvider defaultTheme="system" storageKey="kia-theme">
                    <Suspense fallback={null}>
                        <Header />
                        {children}
                        <Analytics />
                    </Suspense>
                </ThemeProvider>

                <NotificationDisplay />
                <AuthErrorHandlerWrapper />
        </AuthProvider>
        <InstallPrompt />
        <MobileBottomNav />
        </body>
        </html>
    )
}
