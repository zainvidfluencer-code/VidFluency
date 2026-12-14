import Image from "next/image";
import Link from "next/link";
import { siteContent } from "@/content/site-content";
import { BookCallLink } from "@/components/book-call-link";
import { publicAsset } from "@/lib/public-asset";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-top">
        <div className="footer-brand">
          <Link href="/" aria-label="Vidfluencer home">
            <Image className="footer-logo-image" src={publicAsset(siteContent.logo)} alt="Vidfluencer" width={64} height={50} unoptimized />
          </Link>
          <p>{siteContent.footerDescription}</p>
        </div>

        <div className="footer-column">
          <h2>Explore</h2>
          <a href="#case-studies">Case studies</a>
          <a href="#services">Services</a>
          <a href="#how-it-works">How it works</a>
          <a href="#faq">FAQ</a>
        </div>

        <div className="footer-column">
          <h2>Find us</h2>
          <a href={siteContent.social.tiktok.url} target="_blank" rel="noreferrer">
            TikTok <span>{siteContent.social.tiktok.handle}</span>
          </a>
          <a href={siteContent.social.instagram.url} target="_blank" rel="noreferrer">
            Instagram <span>{siteContent.social.instagram.handle}</span>
          </a>
          <BookCallLink className="footer-book" location="footer">
            Calendly <span>Book a call ↗</span>
          </BookCallLink>
        </div>
      </div>

      <div className="shell footer-bottom">
        <p>© {new Date().getFullYear()} Vidfluencer · {siteContent.domain}</p>
        <div>
          <Link href="/privacy">Privacy policy</Link>
          <Link href="/terms">Terms</Link>
        </div>
      </div>
    </footer>
  );
}
