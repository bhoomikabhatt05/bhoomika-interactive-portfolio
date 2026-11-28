"use client";

import { organizedSkillGroups } from "@/data/skills";
import CosmicDialog from "./CosmicDialog";

interface SkillsPanelProps {
  open: boolean;
  onClose: () => void;
}

export default function SkillsPanel({ open, onClose }: SkillsPanelProps) {
  return (
    <CosmicDialog
      open={open}
      onClose={onClose}
      kicker="03 · Skills & Technologies"
      title="A deliberate technical foundation."
      maxWidthClass="max-w-4xl"
    >
      <p className="text-sm sm:text-base text-[#C5BDD6] font-light mb-6">
        Verified technologies and disciplines across my iOS development,
        software engineering coursework, and Apple &amp; Infosys program
        experience.
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        {organizedSkillGroups.map((group) => (
          <div
            key={group.title}
            className="rounded-xl border border-[#B69AFF]/15 bg-[#21153A]/40 p-5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="index-label">{group.number}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#B69AFF]/70" />
            </div>
            <h2 className="mt-2 text-base font-semibold text-[#F5F1FA]">
              {group.title}
            </h2>
            <p className="mt-1 text-xs text-[#C5BDD6] font-light">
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
        ))}
      </div>
    </CosmicDialog>
  );
}
