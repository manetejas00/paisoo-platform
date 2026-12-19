import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { AuthProvider } from "@/components/auth-context";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { site } from "@/data/site";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://paisoo.in";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "PAISOO — Powered by AVC Dhanam | Your money, with a little more direction.",
    template: "%s | PAISOO",
  },
  description: site.description,
  keywords: [
    "Paisoo",
    "AVC Dhanam",
    "financial research India",
    "market intelligence",
    "investing education",
    "stock research",
    "options education",
    "financial calculators",
  ],
  openGraph: {
    title: "PAISOO — Powered by AVC Dhanam",
    description: site.tagline,
    url: siteUrl,
    siteName: "PAISOO",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PAISOO — Powered by AVC Dhanam",
    description: site.tagline,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${spaceGrotesk.variable} ${inter.variable} antialiased`}>
        <ThemeProvider>
          <AuthProvider>
            <a
              href="#main"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-lime focus:px-4 focus:py-2 focus:text-ink focus-ring"
            >
              Skip to content
            </a>
            <Nav />
            <main id="main" className="min-h-screen">
              {children}
            </main>
            <Footer />
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
