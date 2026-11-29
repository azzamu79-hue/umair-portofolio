import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter-tight";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "./globals.css";
import { site } from "@/content/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.shortName} — Runner. Coach. Sports science student.`,
    template: `%s — ${site.shortName}`,
  },
  description: site.description,
  authors: [{ name: site.name }],
  keywords: ["running", "running coach", "distance running", "trail running", "Yogyakarta", "athletics"],
  openGraph: {
    type: "profile",
    title: `${site.shortName} — A work in progress.`,
    description: site.description,
    url: "/",
    siteName: site.shortName,
    images: [{ url: "/images/hero-run.jpg", width: 1500, height: 2000, alt: "Umair running" }],
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#0b0b0a",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  alternateName: site.shortName,
  jobTitle: "Running Coach",
  url: site.url,
  address: { "@type": "PostalAddress", addressLocality: "Yogyakarta", addressCountry: "ID" },
  alumniOf: "Universitas Negeri Yogyakarta",
  sameAs: ["https://instagram.com/umairazzm"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Enables reveal animations only when JS runs */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
