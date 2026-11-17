import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Reveal from "@/components/Reveal";
import { ChatWidget } from "@/tools/live-chat/chat-widget";
import { VisitDialogProvider } from "@/components/VisitDialog";
import { church, isDemo, pastor, siteUrl } from "@/lib/site";
import "./globals.css";

// Dated things (the next service, events that expire) switch over on their own; re-render hourly.
export const revalidate = 3600;

const display = localFont({
  src: "../fonts/playfair-display-500-900.woff2",
  variable: "--font-display",
  display: "swap",
});
const carved = localFont({
  src: "../fonts/cinzel-400-700.woff2",
  variable: "--font-carved",
  display: "swap",
});
const body = localFont({
  src: "../fonts/inter-300-700.woff2",
  variable: "--font-body",
  display: "swap",
});

const description = `${church.name} — a country SBC church on New Dennison Road outside ${church.city}, ${church.state}. Sunday School 9:30 am, Worship 10:45 am. ${pastor.title} ${pastor.name}.`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${church.name} · ${church.city}, ${church.stateCode}`,
    template: `%s · ${church.short}`,
  },
  description,
  openGraph: {
    type: "website",
    siteName: church.name,
    title: church.name,
    description,
    images: ["/photos/hero-sunset.jpg"],
  },
  twitter: { card: "summary_large_image" },
  robots: isDemo ? { index: false, follow: false } : undefined,
};

export const viewport: Viewport = {
  themeColor: "#14120e",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Church",
  name: church.name,
  url: siteUrl,
  description,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${church.streetNumber} ${church.street}`.trim(),
    addressLocality: church.city,
    addressRegion: church.stateCode,
    postalCode: church.zip,
    addressCountry: "US",
  },
  sameAs: [church.facebook, church.youtube].filter(Boolean),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${carved.variable} ${body.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <VisitDialogProvider>
          {/* Header renders its own phone menu as a sibling, never inside the blurred bar. */}
          <Header />
          <main>{children}</main>
          <Footer />
        </VisitDialogProvider>
        <Reveal />
        <ChatWidget />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
