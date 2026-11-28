"use client";

import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { experiences } from "@/data/experience";

export default function Experience() {
  return (
    <section id="experience" className="relative py-28 md:py-36">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <SectionHeading
          index="02"
          kicker="Experience"
          title="Engineering experience, in practice."
          subtitle="Professional experience building iOS applications, integrating backend services, and collaborating in real engineering teams."
        />

        <div className="relative mt-16 md:mt-20 pl-7 sm:pl-10">
          {/* Vertical rule */}
          <div
            className="absolute left-2 sm:left-[1.1rem] top-1 bottom-1 w-px bg-gradient-to-b from-nebula-lilac/50 via-white/[0.1] to-transparent"
            aria-hidden="true"
          />

          <div className="space-y-16 md:space-y-20">
            {experiences.map((exp, index) => (
              <Reveal key={exp.company} delay={index * 90}>
                <article className="relative group">
                  {/* Node */}
                  <div
                    className="absolute -left-[35px] sm:-left-[52px] top-1.5 flex items-center justify-center"
                    aria-hidden="true"
                  >
                    <span className="w-3.5 h-3.5 rounded-full border border-nebula-lilac/60 bg-bg-primary flex items-center justify-center group-hover:border-nebula-lilac transition-colors">
                      <span className="w-1.5 h-1.5 rounded-full bg-nebula-lilac/80 group-hover:bg-nebula-lilac transition-colors" />
                    </span>
                  </div>

                  <div>
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-3 pb-5 border-b hairline">
                      <div>
                        <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-text-primary">
                          {exp.company}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-nebula-lavender">
                          {exp.role}
                        </p>
                      </div>
                      <p className="flex flex-wrap items-center gap-x-2 font-mono text-[11px] text-text-tertiary">
                        <span>{exp.period}</span>
                        {exp.location && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>{exp.location}</span>
                          </>
                        )}
                      </p>
                    </div>

                    {/* Bullets */}
                    <ul className="mt-5 space-y-3">
                      {exp.description.map((bullet, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-3 text-sm text-text-secondary leading-relaxed font-light"
                        >
                          <span
                            className="mt-[0.55rem] h-1 w-1 rounded-full bg-nebula-lilac/70 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}