import type { Metadata } from "next";
import { siteContent } from "@/content/site-content";

export const metadata: Metadata = { title: siteContent.legal.privacyTitle, robots: { index: false, follow: true } };

export default function PrivacyPage() {
  return (
    <main className="legal-page" id="main-content">
      <div className="shell legal-copy">
        <p className="eyebrow">Vidfluencer.io</p>
        <h1>{siteContent.legal.privacyTitle}</h1>
        <p className="legal-placeholder">{siteContent.legal.placeholder}</p>
      </div>
    </main>
  );
}
