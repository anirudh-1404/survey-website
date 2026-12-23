import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { getSiteUrl } from "@/lib/site-url";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "SayNow — Independent News Analysis, Policy Explainers & Civic Journalism",
    template: "%s | SayNow",
  },
  description:
    "In-depth, non-partisan policy analysis, data-backed explainers, and civic journalism for India in English, Hindi, and Punjabi.",
  keywords: [
    "India policy analysis",
    "news explainers",
    "Punjab politics",
    "civic journalism",
    "data-backed reporting",
    "SayNow",
  ],
  authors: [{ name: "SayNow Editorial Team" }],
  alternates: {
    canonical: "https://saynow.in/",
  },
  openGraph: {
    title: "SayNow — Independent News Analysis, Policy Explainers & Civic Journalism",
    description:
      "In-depth, non-partisan policy analysis, data-backed explainers, and civic journalism for India in English, Hindi, and Punjabi.",
    url: "https://saynow.in/",
    siteName: "SayNow",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "SayNow — Independent News Analysis, Policy Explainers & Civic Journalism",
    description:
      "In-depth, non-partisan policy analysis, data-backed explainers, and civic journalism for India in English, Hindi, and Punjabi.",
  },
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
  verification: {
    google: "JH-bwIEmWDLC_gWX9_rKyU5DTzSJjLf2ftQoVeewtsM",
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/icon.svg",
    shortcut: "/icon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#090a0f",
  width: "device-width",
  initialScale: 1,
};

import { Toaster } from "sonner";
import { SiteVisitorTracker } from "@/components/analytics/SiteVisitorTracker";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
    >
      <head>
        <meta
          name="google-site-verification"
          content="JH-bwIEmWDLC_gWX9_rKyU5DTzSJjLf2ftQoVeewtsM"
        />
        <meta
          name="google-adsense-account"
          content="ca-pub-6069508290921658"
        />
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6069508290921658"
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#090a0f] text-[#f4f4f7] selection:bg-rose-900 selection:text-white">
        <SiteVisitorTracker />
        {children}
        <Toaster
          position="top-right"
          theme="dark"
          richColors
          closeButton
          toastOptions={{
            style: {
              background: "#12141c",
              border: "1px solid rgba(255, 255, 255, 0.12)",
              color: "#f4f4f7",
            },
          }}
        />
      </body>
    </html>
  );
}
