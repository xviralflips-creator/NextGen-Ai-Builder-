import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { Toaster } from "react-hot-toast";
import "./globals.css";
import { AuthProvider } from "@/lib/auth-context";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap"
});

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap"
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap"
});

export const metadata: Metadata = {
  title: "NextGen AI Builder — Build Websites & Apps with AI in Seconds",
  description:
    "An all-in-one AI Website Builder, App Builder, Landing Page Generator and GitHub Deployment platform powered by Google Gemini.",
  keywords: [
    "AI website builder",
    "AI app builder",
    "Gemini",
    "Next.js",
    "landing page generator",
    "GitHub deployment"
  ],
  openGraph: {
    title: "NextGen AI Builder",
    description: "Build production-grade websites and apps with AI in seconds.",
    type: "website"
  }
};

export const viewport: Viewport = {
  themeColor: "#0a0a14",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${display.variable} ${mono.variable} font-sans relative overflow-x-hidden`}>
        <AuthProvider>
          {children}
          <Toaster
            position="bottom-right"
            toastOptions={{
              style: {
                background: "rgba(20, 20, 30, 0.85)",
                backdropFilter: "blur(20px)",
                color: "#fff",
                border: "1px solid rgba(168, 85, 247, 0.3)",
                borderRadius: "16px"
              }
            }}
          />
        </AuthProvider>
      </body>
    </html>
  );
}
