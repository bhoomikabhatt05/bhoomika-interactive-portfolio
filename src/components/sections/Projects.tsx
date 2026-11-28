"use client";

import Link from "next/link";
import { ArrowUpRight, Award, Lock } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import ProjectShowcase from "@/components/projects/ProjectShowcase";
import { projects } from "@/data/projects";

export default function Projects() {
  const featured = projects.filter((p) => p.public);

  return (
    <section id="projects" className="relative py-28 md:py-36">
      <div id="work" className="absolute -top-16" aria-hidden="true" />

      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading
          index="03"
          kicker="Selected Projects"
          title="Thoughtful software built for real workflows."
          subtitle="B-Easy leads with voice and text retail workflows. SafeHer follows as an Apple Swift Student Challenge interactive playground, alongside LumaCare."
        />

        <div className="mt-20 md:mt-28 space-y-28 md:space-y-36">
          {featured.map((project, i) => {
            const isFlagship = project.kind === "flagship";
            return (
              <Reveal key={project.id} delay={0}>
                <article className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
                  <div className="lg:col-span-7 flex justify-center lg:justify-start lg:order-1">
                    <Link
                      href={`${project.slug}?from=classic`}
                      className="block focus-visible:outline-none"
                      aria-label={`Open ${project.title} case study`}
                    >
                      <ProjectShowcase
                        project={project}
                        priority={i === 0}
                        className="transition-transform duration-500 hover:-translate-y-1"
                      />
                    </Link>
                  </div>

                  <div className="lg:col-span-5 lg:order-2">
                    <div className="flex items-center justify-between mb-7">
                      <div className="flex items-center gap-4">
                        <span className="index-label">{project.number}</span>
                        <span className="chip chip-sm">
                          {project.statusType === "recognition" ? (
                            <>
                              <Award size={11} className="text-nebula-lilac" />
                              {project.statusLabel}
                            </>
                          ) : project.statusType === "private" ? (
                            <>
                              <Lock size={11} className="text-nebula-lilac" />
                              {project.statusLabel}
                            </>
                          ) : (
                            project.statusLabel
                          )}
                        </span>
                      </div>
                    </div>

                    <p className="meta mb-5">
                      {isFlagship ? "Featured iOS Project" : "Product Case Study"}
                    </p>
                    <Link href={`${project.slug}?from=classic`} className="group block">
                      <h3 className="text-4xl sm:text-5xl md:text-[3.4rem] font-semibold tracking-[-0.03em] leading-[1.02] text-text-primary group-hover:text-text-accent transition-colors duration-300">
                        {project.title}
                      </h3>
                      <p className="mt-3 text-base sm:text-lg font-medium text-text-secondary">
                        {project.subtitle}
                      </p>
                    </Link>

                    <p className="lede mt-6 text-sm sm:text-base">
                      {project.summary}
                    </p>

                    <div className="mt-7 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="chip chip-sm"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-10">
                      <Link
                        href={`${project.slug}?from=classic`}
                        className="group/link inline-flex items-center gap-2 text-sm font-mono tracking-[0.1em] uppercase text-nebula-lilac"
                      >
                        <span className="relative">
                          Explore Case Study
                          <span className="absolute -bottom-1 left-0 h-px w-full bg-nebula-lilac/30 transition-colors duration-300 group-hover/link:bg-nebula-lilac" />
                        </span>
                        <ArrowUpRight
                          size={15}
                          className="transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                        />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
