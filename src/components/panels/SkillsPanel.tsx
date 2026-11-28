"use client";

import { organizedSkillGroups } from "@/data/skills";
import CosmicDialog from "./CosmicDialog";

interface SkillsPanelProps {
  open: boolean;
  onClose: () => void;
}

const ACCENTS = ["#00E5FF", "#FF4FD8", "#10B981", "#FBBF24", "#38BDF8"];

export default function SkillsPanel({ open, onClose }: SkillsPanelProps) {
  return (
    <CosmicDialog
      open={open}
      onClose={onClose}
      kicker="03 · Skills & Technologies"
      title="A deliberate technical foundation."
      maxWidthClass="max-w-4xl"
    >
      <p className="text-sm sm:text-base text-[#94A3B8] font-light mb-6">
        Verified technologies and disciplines across my iOS development,
        software engineering coursework, and Apple &amp; Infosys program
        experience.
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        {organizedSkillGroups.map((group, idx) => {
          const color = ACCENTS[idx % ACCENTS.length];
          return (
            <div
              key={group.title}
              className="rounded-xl border border-[#00E5FF]/15 bg-[#111936]/60 p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="index-label" style={{ color }}>
                  {group.number}
                </span>
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: color }}
                />
              </div>
              <h2 className="mt-2 text-base font-semibold text-[#F1F5F9]">
                {group.title}
              </h2>
              <p className="mt-1 text-xs text-[#94A3B8] font-light">
                {group.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span key={skill} className="chip chip-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </CosmicDialog>
  );
}
