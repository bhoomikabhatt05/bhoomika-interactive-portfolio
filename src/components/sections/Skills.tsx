"use client";

import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { organizedSkillGroups } from "@/data/skills";

export default function Skills() {
  return (
    <section id="skills" className="relative py-28 md:py-36">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading
          index="04"
          kicker="Skills & Technologies"
          title="A deliberate technical foundation."
          subtitle="Verified technologies across programming, native iOS development, UI/UX design, software engineering, and developer tooling."
        />

        <div className="mt-16 md:mt-20">
          {organizedSkillGroups.map((group, i) => {
            const colors = ["#FDBA74", "#F0A6CA", "#B8A9E8", "#FDBA74", "#F0A6CA", "#B8A9E8"];
            const color = colors[i % colors.length];
            return (
              <Reveal key={group.title} delay={i * 60}>
                <div className="grid gap-6 border-t hairline py-9 sm:grid-cols-12 sm:gap-8">
                  <div className="sm:col-span-4">
                    <span className="index-label" style={{ color }}>{group.number}</span>
                    <h3 className="mt-2.5 text-base font-semibold tracking-tight text-text-primary">
                      {group.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-text-tertiary font-light">
                      {group.description}
                    </p>
                  </div>

                  <div className="sm:col-span-8 flex flex-wrap items-start gap-2.5">
                    {group.skills.map((skill) => (
                      <span key={skill} className="chip">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
