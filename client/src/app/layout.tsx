import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL('https://devhubs.in'),
  title: {
    default: "DevHubs | Learn by Building Real Projects",
    template: "%s | DevHubs Cohort",
  },
  description: "A live, guided remote cohort for student developers. Stop watching tutorials and start shipping real software with mentorship.",
  keywords: ["developer cohort", "coding bootcamp", "react course", "nextjs tutorial", "web development mentorship", "student developer community"],
  authors: [{ name: "DevHubs Team" }],
  creator: "DevHubs",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://devhubs.in",
    title: "DevHubs | The Cohort for Builders",
    description: "Don't just learn syntax. Build real-world applications with expert guidance in a 4-week intensive cohort.",
    siteName: "DevHubs",
    images: [{
      url: "/og-image.png",
      width: 1200,
      height: 630,
      alt: "DevHubs Cohort - Learn by Building",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "DevHubs | Learn by Building",
    description: "A live, guided remote cohort for student developers.",
    creator: "@devhubs_cohort",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} antialiased bg-background text-foreground flex flex-col min-h-screen`}
      >
        <Navbar />
        <main className="flex-1 pt-16">
          {children}
        </main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "DevHubs",
              "url": "https://devhubs.in",
              "logo": "https://devhubs.in/logo.png",
              "sameAs": [
                "https://twitter.com/devhubs_cohort",
                "https://linkedin.com/company/devhubs",
                "https://github.com/devhubs"
              ],
              "description": "A live, guided remote cohort for student developers."
            })
          }}
        />
      </body>
    </html>
  );
}
