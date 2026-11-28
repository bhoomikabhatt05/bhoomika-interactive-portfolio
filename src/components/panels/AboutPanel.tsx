"use client";

import { ArrowDownRight, GraduationCap, Layers, Smartphone } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import CosmicDialog from "./CosmicDialog";

interface AboutPanelProps {
  open: boolean;
  onClose: () => void;
}

export default function AboutPanel({ open, onClose }: AboutPanelProps) {
  return (
    <CosmicDialog
      open={open}
      onClose={onClose}
      kicker="01 · About Me"
      title="From requirements to reliable products."
    >
      <div className="space-y-8">
        <div className="space-y-4 text-base leading-relaxed text-[#474D5D]">
          <p className="text-lg sm:text-xl font-medium text-[#11131A]">
            I&apos;m a Computer Science Engineering student focused on building
            thoughtful{" "}
            <span className="text-[#2563EB]">iOS applications</span> and
            reliable software.
          </p>
          <p>
            My core technical work centers on Swift and SwiftUI — crafting
            responsive native interfaces, structuring applications cleanly with
            MVC/MVVM, and refining interaction details. I pair that with data
            structures, algorithms, APIs, and database integration.
          </p>
          <p>
            I enjoy taking an ambiguous real-world problem through its complete
            lifecycle: understanding user needs, designing calm and accessible
            interfaces, implementing clean code, and refining edge cases.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-[#2563EB]/20 bg-[#EFF6FF]/60 p-4">
            <div className="flex items-center gap-2 text-[#2563EB]">
              <GraduationCap size={16} />
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em]">
                Education
              </span>
            </div>
            <p className="mt-2.5 text-sm font-semibold text-[#11131A]">
              {siteConfig.university}
            </p>
            <p className="mt-1 text-xs text-[#474D5D]">
              Computer Science Engineering
            </p>
          </div>

          <div className="rounded-xl border border-[#F43F5E]/20 bg-[#FFF1F2]/60 p-4">
            <div className="flex items-center gap-2 text-[#F43F5E]">
              <Smartphone size={16} />
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em]">
                Primary Focus
              </span>
            </div>
            <p className="mt-2.5 text-sm font-semibold text-[#11131A]">
              iOS &amp; SwiftUI
            </p>
            <p className="mt-1 text-xs text-[#474D5D]">
              Offline-first &amp; native product engineering
            </p>
          </div>

          <div className="rounded-xl border border-[#10B981]/20 bg-[#ECFDF5]/60 p-4">
            <div className="flex items-center gap-2 text-[#10B981]">
              <Layers size={16} />
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em]">
                Design Philosophy
              </span>
            </div>
            <p className="mt-2.5 text-sm font-semibold text-[#11131A]">
              Clarity &amp; Accessibility
            </p>
            <p className="mt-1 text-xs text-[#474D5D]">
              Calm hierarchy and purposeful interactions
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#11131A]/10 pt-6">
          <p className="font-mono text-xs text-[#6E7587]">
            Based in {siteConfig.location}
          </p>
          <a
            href={siteConfig.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost text-xs"
          >
            <span>Download Resume</span>
            <ArrowDownRight size={14} />
          </a>
        </div>
      </div>
    </CosmicDialog>
  );
}
