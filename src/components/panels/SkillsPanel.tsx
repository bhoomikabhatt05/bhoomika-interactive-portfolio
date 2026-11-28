"use client";

import { organizedSkillGroups } from "@/data/skills";
import CosmicDialog from "./CosmicDialog";

interface SkillsPanelProps {
  open: boolean;
  onClose: () => void;
}

const ACCENTS = ["#FDBA74", "#F0A6CA", "#B8A9E8", "#FDBA74", "#F0A6CA", "#B8A9E8"];

export default function SkillsPanel({ open, onClose }: SkillsPanelProps) {
  return (
    <CosmicDialog
      open={open}
      onClose={onClose}
      kicker="Station 04 · Skills & Technologies"
      title="A deliberate technical foundation."
      maxWidthClass="max-w-4xl"
    >
      <p className="text-sm sm:text-base text-[#C9C3D8] font-light mb-6">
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
              className="rounded-xl border border-[#FAF3E8]/12 bg-[#1E2947]/60 p-5"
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
              <h2 className="mt-2 text-base font-semibold text-[#FAF3E8]">
                {group.title}
              </h2>
              <p className="mt-1 text-xs text-[#C9C3D8] font-light">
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
