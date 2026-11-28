"use client";

import { GraduationCap, Layers, Smartphone } from "lucide-react";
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
      kicker="Station 01 · About Me"
      title="Building thoughtful, reliable software for real-world problems."
    >
      <div className="space-y-8">
        <div className="space-y-4 text-base leading-relaxed text-[#C9C3D8] font-light">
          <p className="text-lg sm:text-xl font-normal text-[#FAF3E8]">
            I&apos;m a Computer Science Engineer focused on{" "}
            <span className="text-[#F0A6CA]">iOS Development</span>,{" "}
            <span className="text-[#FDBA74]">Software Engineering</span>, DSA
            &amp; Problem Solving, and APIs &amp; Data.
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
          <div className="rounded-xl border border-[#FAF3E8]/12 bg-[#1E2947]/65 p-4">
            <div className="flex items-center gap-2 text-[#FDBA74]">
              <GraduationCap size={16} />
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em]">
                Education
              </span>
            </div>
            <p className="mt-2.5 text-sm font-medium text-[#FAF3E8]">
              B.Tech Computer Science and Engineering
            </p>
            <p className="mt-1 text-xs text-[#C9C3D8]">
              {siteConfig.university} · Expected 2027
            </p>
          </div>

          <div className="rounded-xl border border-[#FAF3E8]/12 bg-[#1E2947]/65 p-4">
            <div className="flex items-center gap-2 text-[#F0A6CA]">
              <Smartphone size={16} />
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em]">
                Primary Focus
              </span>
            </div>
            <p className="mt-2.5 text-sm font-medium text-[#FAF3E8]">
              iOS &amp; SwiftUI
            </p>
            <p className="mt-1 text-xs text-[#C9C3D8]">
              Offline-first &amp; native product engineering
            </p>
          </div>

          <div className="rounded-xl border border-[#FAF3E8]/12 bg-[#1E2947]/65 p-4">
            <div className="flex items-center gap-2 text-[#B8A9E8]">
              <Layers size={16} />
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em]">
                Design Philosophy
              </span>
            </div>
            <p className="mt-2.5 text-sm font-medium text-[#FAF3E8]">
              Clarity &amp; Accessibility
            </p>
            <p className="mt-1 text-xs text-[#C9C3D8]">
              Calm hierarchy and purposeful interactions
            </p>
          </div>
        </div>

        <div className="border-t border-[#FAF3E8]/12 pt-5">
          <p className="font-mono text-xs text-[#8D88A6]">
            Based in {siteConfig.location}
          </p>
        </div>
      </div>
    </CosmicDialog>
  );
}
