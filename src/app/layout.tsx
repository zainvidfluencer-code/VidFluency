import type { Metadata, Viewport } from "next";
import Script from "next/script";
import type { ReactNode } from "react";
import { siteContent } from "@/content/site-content";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ScrollReveal } from "@/components/scroll-reveal";
import { publicAsset } from "@/lib/public-asset";
import "./globals.css";
import "./site-enhancements.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteContent.url),
  title: {
    default: "Vidfluencer | UGC creator campaigns for brands",
    template: "%s | Vidfluencer",
  },
  description:
    "UGC creator campaigns for brands in English, Spanish, French and German. 150+ qualified Tier 1 creators. No agency fees for brands.",
  applicationName: siteContent.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteContent.url,
    siteName: siteContent.name,
    title: "Vidfluencer | UGC creator campaigns for brands",
    description: "Top-tier UGC creators. Four languages. Zero agency fees for brands.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vidfluencer | UGC creator campaigns for brands",
    description: "Top-tier UGC creators. Four languages. Zero agency fees for brands.",
  },
  icons: {
    icon: [
      { url: publicAsset("/favicon.svg"), type: "image/svg+xml", sizes: "any" },
      { url: publicAsset("/favicon.ico"), sizes: "48x48" },
      { url: publicAsset("/icon-192.png"), type: "image/png", sizes: "192x192" },
    ],
    shortcut: publicAsset("/favicon.ico"),
    apple: publicAsset("/apple-touch-icon.png"),
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  colorScheme: "light",
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteContent.name,
  url: siteContent.url,
  logo: `${siteContent.url}${siteContent.logo}`,
  sameAs: [siteContent.social.tiktok.url, siteContent.social.instagram.url],
};

function AnalyticsScripts() {
  const plausibleDomain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  return (
    <>
      {plausibleDomain ? (
        <Script defer data-domain={plausibleDomain} src="https://plausible.io/js/script.js" strategy="afterInteractive" />
      ) : null}
      {gaId ? (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
          <Script id="google-analytics" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || []; function gtag(){window.dataLayer.push(arguments);} window.gtag = gtag; gtag('js', new Date()); gtag('config', '${gaId}');`}
          </Script>
        </>
      ) : null}
    </>
  );
}

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <SiteHeader />
        {children}
        <ScrollReveal />
        <SiteFooter />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema).replace(/</g, "\\u003c") }} />
        <AnalyticsScripts />
      </body>
    </html>
  );
}
