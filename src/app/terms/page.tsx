import type { Metadata } from "next";
import { siteContent } from "@/content/site-content";

export const metadata: Metadata = { title: siteContent.legal.termsTitle, robots: { index: false, follow: true } };

export default function TermsPage() {
  return (
    <main className="legal-page" id="main-content">
      <div className="shell legal-copy">
        <p className="eyebrow">Vidfluencer.io</p>
        <h1>{siteContent.legal.termsTitle}</h1>
        <p className="legal-placeholder">{siteContent.legal.placeholder}</p>
      </div>
    </main>
  );
}
