"use client";

import { ArrowUpRight, FileDown, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { siteConfig } from "@/data/siteConfig";
import CosmicDialog from "./CosmicDialog";

interface ContactPanelProps {
  open: boolean;
  onClose: () => void;
}

const channels = [
  {
    label: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    external: false,
    color: "#2563EB",
    Icon: Mail,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/bhoomika-bhatt",
    href: siteConfig.linkedinUrl,
    external: true,
    color: "#06B6D4",
    Icon: LinkedinIcon,
  },
  {
    label: "GitHub",
    value: "github.com/bhoomikabhatt05",
    href: siteConfig.githubUrl,
    external: true,
    color: "#11131A",
    Icon: GithubIcon,
  },
  {
    label: "Resume",
    value: "View / Download PDF",
    href: siteConfig.resumeUrl,
    external: true,
    color: "#F43F5E",
    Icon: FileDown,
  },
];

export default function ContactPanel({ open, onClose }: ContactPanelProps) {
  return (
    <CosmicDialog
      open={open}
      onClose={onClose}
      kicker="04 · Contact"
      title="Let's build something useful."
      maxWidthClass="max-w-2xl"
    >
      <p className="text-sm sm:text-base text-[#474D5D] leading-relaxed">
        I&apos;m based in {siteConfig.location} and open to internships,
        graduate roles, iOS development opportunities, and product-focused
        software engineering.
      </p>

      <div className="mt-6 divide-y divide-[#11131A]/10 border-t border-b border-[#11131A]/10">
        {channels.map((ch) => {
          const Icon = ch.Icon;
          return (
            <a
              key={ch.label}
              href={ch.href}
              {...(ch.external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="group flex items-center justify-between gap-4 py-4 transition-colors hover:bg-[#FAF8F5] px-2 -mx-2 rounded-lg"
            >
              <div className="flex items-center gap-4 min-w-0">
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#11131A]/10 bg-[#FAF8F5] transition-colors"
                  style={{ color: ch.color }}
                >
                  <Icon size={17} />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#6E7587]">
                    {ch.label}
                  </p>
                  <p className="truncate text-sm font-semibold text-[#11131A] group-hover:text-[#2563EB] transition-colors">
                    {ch.value}
                  </p>
                </div>
              </div>
              <ArrowUpRight
                size={16}
                className="shrink-0 text-[#6E7587] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#2563EB]"
              />
            </a>
          );
        })}
      </div>
    </CosmicDialog>
  );
}
