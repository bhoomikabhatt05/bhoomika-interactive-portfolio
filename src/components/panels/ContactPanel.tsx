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
    color: "#00E5FF",
    Icon: Mail,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/bhoomika-bhatt",
    href: siteConfig.linkedinUrl,
    external: true,
    color: "#38BDF8",
    Icon: LinkedinIcon,
  },
  {
    label: "GitHub",
    value: "github.com/bhoomikabhatt05",
    href: siteConfig.githubUrl,
    external: true,
    color: "#10B981",
    Icon: GithubIcon,
  },
  {
    label: "Resume",
    value: "View / Download PDF",
    href: siteConfig.resumeUrl,
    external: true,
    color: "#FF4FD8",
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
      <p className="text-sm sm:text-base text-[#94A3B8] font-light leading-relaxed">
        I&apos;m based in {siteConfig.location} and open to internships,
        graduate roles, iOS development opportunities, and product-focused
        software engineering.
      </p>

      <div className="mt-6 divide-y divide-[#00E5FF]/15 border-t border-b border-[#00E5FF]/15">
        {channels.map((ch) => {
          const Icon = ch.Icon;
          return (
            <a
              key={ch.label}
              href={ch.href}
              {...(ch.external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="group flex items-center justify-between gap-4 py-4 transition-colors hover:bg-[#111936]/70 px-2 -mx-2 rounded-lg"
            >
              <div className="flex items-center gap-4 min-w-0">
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#00E5FF]/20 bg-[#111936]"
                  style={{ color: ch.color }}
                >
                  <Icon size={17} />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#64748B]">
                    {ch.label}
                  </p>
                  <p className="truncate text-sm font-medium text-[#F1F5F9] group-hover:text-[#00E5FF] transition-colors">
                    {ch.value}
                  </p>
                </div>
              </div>
              <ArrowUpRight
                size={16}
                className="shrink-0 text-[#64748B] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#00E5FF]"
              />
            </a>
          );
        })}
      </div>
    </CosmicDialog>
  );
}
