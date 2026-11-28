"use client";

import Link from "next/link";
import SocialLinks from "@/components/ui/SocialLinks";
import { siteConfig } from "@/data/siteConfig";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t hairline py-12">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 grid gap-10 md:grid-cols-12 md:items-start">
        <div className="space-y-2 md:col-span-5">
          <Link
            href="/"
            className="group inline-flex items-baseline gap-0.5 text-sm font-semibold tracking-tight text-text-primary"
          >
            <span>Bhoomika</span>
            <span className="accent-word group-hover:text-text-primary transition-colors">
              Bhatt
            </span>
          </Link>
          <p className="text-[11px] text-text-tertiary font-mono tracking-[0.06em] uppercase">
            {siteConfig.title} — {siteConfig.location}
          </p>
        </div>

        <nav aria-label="Footer" className="md:col-span-4">
          <p className="meta">Sections</p>
          <ul className="mt-4 grid grid-cols-2 gap-x-8 gap-y-3">
            {siteConfig.navLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-sm text-text-secondary transition-colors hover:text-text-primary"
                >
                  {link.label.charAt(0) + link.label.slice(1).toLowerCase()}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-3 md:justify-self-end md:text-right">
          <p className="meta">Elsewhere</p>
          <div className="mt-4 flex md:justify-end">
            <SocialLinks showEmail={true} iconSize={17} />
          </div>
          <p className="mt-4 text-[11px] text-text-tertiary font-mono">
            &copy; {siteConfig.copyrightYear} {siteConfig.name}. Built with care.
          </p>
        </div>
      </div>
    </footer>
  );
}
