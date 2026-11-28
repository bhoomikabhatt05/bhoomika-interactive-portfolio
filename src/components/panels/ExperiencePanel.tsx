"use client";

import { experiences } from "@/data/experience";
import CosmicDialog from "./CosmicDialog";

interface ExperiencePanelProps {
  open: boolean;
  onClose: () => void;
}

export default function ExperiencePanel({
  open,
  onClose,
}: ExperiencePanelProps) {
  return (
    <CosmicDialog
      open={open}
      onClose={onClose}
      kicker="02 · Experience"
      title="Engineering experience, in practice."
    >
      <div className="relative pl-6 sm:pl-8">
        <div
          className="absolute left-2 top-2 bottom-2 w-px bg-gradient-to-b from-[#B69AFF]/70 via-[#7552B8]/40 to-transparent"
          aria-hidden="true"
        />

        <div className="space-y-10">
          {experiences.map((exp) => (
            <article key={exp.company} className="relative">
              <span
                className="absolute -left-[22px] sm:-left-[30px] top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-[#B69AFF]/70 bg-[#100D20]"
                aria-hidden="true"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#E7A9D2]" />
              </span>

              <div className="rounded-xl border border-[#B69AFF]/15 bg-[#21153A]/40 p-5">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-[#B69AFF]/12 pb-4">
                  <div>
                    <h2 className="text-base sm:text-lg font-semibold text-[#F5F1FA]">
                      {exp.company}
                    </h2>
                    <p className="mt-1 text-sm font-medium text-[#B69AFF]">
                      {exp.role}
                    </p>
                  </div>
                  <p className="font-mono text-[11px] text-[#C5BDD6]">
                    {exp.period}
                    {exp.location ? ` · ${exp.location}` : ""}
                  </p>
                </div>

                <ul className="mt-4 space-y-2.5">
                  {exp.description.map((bullet, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm text-[#C5BDD6] leading-relaxed font-light"
                    >
                      <span
                        className="mt-2 h-1 w-1 rounded-full bg-[#E7A9D2] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </CosmicDialog>
  );
}
