import type { Metadata, Viewport } from "next";
import { Coming_Soon, Short_Stack, Zen_Maru_Gothic } from "next/font/google";
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import "./globals.css";

// Body copy: Zen Maru Gothic; headings: Short Stack (single weight); her name and handwritten notes: Coming Soon
const zen = Zen_Maru_Gothic({
  subsets: ["latin"],
  variable: "--font-zen",
  display: "swap",
  weight: ["500", "700", "900"],
});

const shortStack = Short_Stack({
  subsets: ["latin"],
  variable: "--font-stack",
  display: "swap",
  weight: "400",
});

const comingSoon = Coming_Soon({
  subsets: ["latin"],
  variable: "--font-coming",
  display: "swap",
  weight: "400",
});

const title = "Isabel Abonitalla · Product Manager who builds";
const description =
  "Isabel Abonitalla is a new-grad product manager who builds what she specs: BS in Cloud Computing & Solutions from Purdue, former Roblox PM intern and Microsoft SWE intern. Open to PM and product engineer roles.";

export const metadata: Metadata = {
  metadataBase: new URL("https://isabel-abonitalla.vercel.app"),
  title,
  description,
  openGraph: {
    title,
    description,
    url: "https://isabel-abonitalla.vercel.app",
    siteName: "Isabel Abonitalla",
    images: [{ url: "/og-image.png", width: 1024, height: 682, alt: "Isabel Abonitalla's portfolio" }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.png"],
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
  },
};

export const viewport: Viewport = {
  themeColor: "#ffe4f0",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${zen.variable} ${shortStack.variable} ${comingSoon.variable} font-sans text-ink antialiased`}>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:font-black focus:text-white"
        >
          Skip to content
        </a>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
