"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Menu, Sparkles, X } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { siteConfig } from "@/data/siteConfig";

const NAV_IDS = ["about", "projects", "experience", "skills", "contact"];

interface NavbarProps {
  onSwitchToUniverse?: () => void;
}

export default function Navbar({ onSwitchToUniverse }: NavbarProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const reduce = useReducedMotion();

  const isDetailPage = pathname !== "/";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isDetailPage) return;
    const sections = NAV_IDS.map((id) => document.getElementById(id)).filter(
      Boolean
    ) as HTMLElement[];
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [isDetailPage]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "bg-bg-primary/85 backdrop-blur-xl border-b hairline py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-4">
        {/* Brand */}
        <Link
          href="/?view=classic"
          onClick={() => setOpen(false)}
          className="group flex items-baseline gap-0.5 text-base font-semibold tracking-tight text-text-primary"
        >
          <span>Bhoomika</span>
          <span className="accent-word group-hover:text-text-primary transition-colors duration-300">
            Bhatt
          </span>
        </Link>

        {/* Desktop nav */}
        <nav
          className="hidden md:flex items-center gap-6"
          aria-label="Primary"
        >
          {siteConfig.navLinks.map((item) => {
            const target = item.href.replace("/#", "");
            const isActive = active === target;
            const href = isDetailPage ? `/?view=classic#${target}` : `#${target}`;
            return (
              <Link
                key={item.label}
                href={href}
                aria-current={isActive ? "location" : undefined}
                className={`relative py-1 text-[11px] font-mono tracking-[0.18em] uppercase transition-colors ${
                  isActive ? "text-text-primary" : "text-text-tertiary hover:text-text-secondary"
                }`}
              >
                {item.label}
                <span
                  className={`absolute left-0 -bottom-0.5 h-px bg-nebula-lilac transition-all duration-300 ${
                    isActive ? "right-0 opacity-100" : "right-full opacity-0"
                  }`}
                />
              </Link>
            );
          })}

          {onSwitchToUniverse ? (
            <button
              type="button"
              onClick={onSwitchToUniverse}
              className="ml-2 inline-flex items-center gap-1.5 rounded-full border border-[#11131A]/15 bg-white px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#11131A] shadow-sm hover:border-[#2563EB] hover:text-[#2563EB] transition-colors cursor-pointer"
            >
              <Sparkles size={12} className="text-[#F43F5E]" />
              <span>3D Universe</span>
            </button>
          ) : (
            <Link
              href="/?view=universe"
              className="ml-2 inline-flex items-center gap-1.5 rounded-full border border-[#11131A]/15 bg-white px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#11131A] shadow-sm hover:border-[#2563EB] hover:text-[#2563EB] transition-colors"
            >
              <Sparkles size={12} className="text-[#F43F5E]" />
              <span>3D Universe</span>
            </Link>
          )}
        </nav>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="md:hidden -mr-2 p-2 text-text-secondary hover:text-text-primary transition-colors"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden fixed inset-x-0 top-[57px] bottom-0 z-40 bg-bg-primary/95 backdrop-blur-2xl flex flex-col justify-between px-6 pb-10 pt-8 overflow-y-auto"
          >
            <nav aria-label="Mobile" className="flex flex-col">
              {siteConfig.navLinks.map((item, i) => {
                const target = item.href.replace("/#", "");
                const href = isDetailPage ? `/?view=classic#${target}` : `#${target}`;
                return (
                  <motion.div
                    key={item.label}
                    initial={reduce ? false : { opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 * i, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="border-b hairline"
                  >
                    <Link
                      href={href}
                      onClick={() => setOpen(false)}
                      aria-current={active === target ? "location" : undefined}
                      className="group flex items-center justify-between py-5"
                    >
                      <span className="text-2xl font-medium tracking-tight text-text-primary">
                        {item.label.charAt(0) + item.label.slice(1).toLowerCase()}
                      </span>
                      <span className="index-label group-hover:text-nebula-lilac transition-colors">
                        0{NAV_IDS.indexOf(target) + 1}
                      </span>
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <div className="space-y-6 pt-6">
              {onSwitchToUniverse ? (
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    onSwitchToUniverse();
                  }}
                  className="btn-primary w-full text-xs cursor-pointer"
                >
                  <Sparkles size={14} />
                  <span>Enter 3D Universe</span>
                </button>
              ) : (
                <Link
                  href="/?view=universe"
                  onClick={() => setOpen(false)}
                  className="btn-primary w-full text-xs"
                >
                  <Sparkles size={14} />
                  <span>Enter 3D Universe</span>
                </Link>
              )}

              <a
                href={`mailto:${siteConfig.email}`}
                className="block text-sm font-mono text-text-secondary hover:text-text-primary transition-colors"
              >
                {siteConfig.email}
              </a>
              <div className="flex items-center gap-6 text-text-secondary">
                <a
                  href={siteConfig.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex items-center gap-1.5 hover:text-text-primary transition-colors"
                >
                  <GithubIcon size={16} /> GitHub
                </a>
                <a
                  href={siteConfig.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex items-center gap-1.5 hover:text-text-primary transition-colors"
                >
                  <LinkedinIcon size={16} /> LinkedIn
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
