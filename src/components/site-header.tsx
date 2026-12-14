"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { siteContent } from "@/content/site-content";
import { BookCallLink } from "@/components/book-call-link";
import { publicAsset } from "@/lib/public-asset";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link className="brand-lockup" href="/" aria-label="Vidfluencer home" onClick={() => setMenuOpen(false)}>
          <Image src={publicAsset(siteContent.logo)} alt="Vidfluencer" width={54} height={42} priority unoptimized />
        </Link>

        <div className="header-actions">
          <BookCallLink className="button button-blue header-mobile-cta" location="header">
            Book a call <span aria-hidden="true">↗</span>
          </BookCallLink>
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
          </button>
        </div>

        <nav id="primary-navigation" className={`primary-navigation${menuOpen ? " is-open" : ""}`} aria-label="Main navigation">
          {siteContent.navigation.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
              {item.label}
            </a>
          ))}
          <BookCallLink className="button button-blue nav-cta" location="header">
            Book a call <span aria-hidden="true">↗</span>
          </BookCallLink>
        </nav>
      </div>
    </header>
  );
}
