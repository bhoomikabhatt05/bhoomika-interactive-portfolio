"use client";

import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { Smartphone, Code2, Binary, Database, Palette, ArrowDownRight } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

const focusAreas = [
  {
    icon: Smartphone,
    label: "iOS Development",
    skills: "Swift · SwiftUI · UIKit · Core ML",
    detail:
      "Building native, responsive mobile applications with modern Swift patterns and offline-first workflows.",
  },
  {
    icon: Code2,
    label: "Software Engineering",
    skills: "OOP · MVC · MVVM · Git",
    detail:
      "Writing structured, maintainable code with solid object-oriented principles and clean architecture.",
  },
  {
    icon: Binary,
    label: "DSA & Problem Solving",
    skills: "Data Structures · Algorithms",
    detail:
      "Applying computational thinking to build efficient, performant solutions to real problems.",
  },
  {
    icon: Database,
    label: "APIs & Data",
    skills: "SQL · Supabase · Database Systems",
    detail:
      "Designing reliable database interactions and integrating clean services for practical functionality.",
  },
  {
    icon: Palette,
    label: "UI/UX & Product Thinking",
    skills: "UI/UX · Interaction Design · Accessibility",
    detail:
      "Bringing product thinking and careful interface design to everything I build — from layout to interaction.",
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-28 md:py-36">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading
          index="01"
          kicker="About"
          title="From requirements to reliable products."
        />

        <div className="grid lg:grid-cols-12 gap-14 lg:gap-20 mt-14 md:mt-20">
          {/* Narrative */}
          <div className="lg:col-span-7 lg:sticky lg:top-28 self-start">
            <Reveal>
              <p className="display text-xl sm:text-2xl">
                I&apos;m a Computer Science Engineering student becoming a well-rounded{" "}
                <span className="text-text-accent">iOS developer</span> and software engineer.
              </p>
              <p className="lede mt-6 text-base sm:text-lg">
                My core work is Swift and SwiftUI: building native interfaces, structuring
                applications cleanly, and refining interaction details. I support that with
                data structures, problem solving, APIs, and data integration, alongside
                product thinking and UI/UX work focused on usability and accessibility.
              </p>
            </Reveal>

            <Reveal delay={120}>
              <p className="lede mt-6 text-base sm:text-lg">
                I enjoy the complete path from an ambiguous requirement to practical,
                working software—clarifying the problem, designing the interaction,
                implementing it carefully, and refining edge cases. I&apos;m currently
                studying at{" "}
                <span className="text-text-primary font-normal">
                  Graphic Era University, Dehradun
                </span>
                .
              </p>
            </Reveal>

            <Reveal delay={200}>
              <a
                href={siteConfig.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link inline-flex items-center gap-2 mt-8 text-sm font-mono tracking-[0.1em] uppercase text-nebula-lilac"
              >
                <span className="relative">
                  Download resume
                  <span className="absolute -bottom-1 left-0 h-px w-full bg-nebula-lilac/30 transition-colors duration-300 group-hover/link:bg-nebula-lilac" />
                </span>
                <ArrowDownRight
                  size={15}
                  className="transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:translate-y-0.5"
                />
              </a>
            </Reveal>
          </div>

          {/* Focus areas — editorial numbered list */}
          <div className="lg:col-span-5">
            <div className="border-t hairline">
              {focusAreas.map((area, i) => {
                const Icon = area.icon;
                return (
                  <Reveal key={area.label} delay={i * 70}>
                    <div className="group py-6 border-b hairline transition-colors duration-300">
                      <div className="flex items-start justify-between gap-4">
                        <div className="min-w-0">
                          <div className="flex items-center gap-3">
                            <span className="index-label">{`0${i + 1}`}</span>
                            <h3 className="text-base font-semibold text-text-primary tracking-tight">
                              {area.label}
                            </h3>
                          </div>
                          <p className="mt-2 pl-9 text-[11px] font-mono uppercase tracking-[0.12em] text-text-tertiary">
                            {area.skills}
                          </p>
                          <p className="mt-2 pl-9 text-sm text-text-secondary leading-relaxed font-light">
                            {area.detail}
                          </p>
                        </div>
                        <Icon
                          size={16}
                          className="mt-0.5 text-text-tertiary group-hover:text-nebula-lilac transition-colors shrink-0"
                        />
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}