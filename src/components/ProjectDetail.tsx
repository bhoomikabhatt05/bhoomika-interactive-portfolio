"use client";

import Link from "next/link";
import Image from "next/image";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion, Variants, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Award, Globe, Lock, Sparkles } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScreenTrio from "@/components/projects/ScreenTrio";
import ProjectGallery from "@/components/projects/ProjectGallery";
import { ProjectData, projects } from "@/data/projects";

const techIconMap: Record<string, typeof Sparkles> = {
  Swift: Sparkles,
  SwiftUI: Sparkles,
};

function BackLink({ fromUniverse }: { fromUniverse: boolean }) {
  return (
    <Link
      href={fromUniverse ? "/?view=universe" : "/?view=classic#projects"}
      className="group inline-flex items-center gap-2 text-[11px] font-mono font-medium tracking-[0.14em] uppercase text-text-secondary hover:text-nebula-lilac transition-colors"
    >
      <ArrowLeft
        size={14}
        className="transition-transform duration-200 group-hover:-translate-x-1.5"
      />
      {fromUniverse ? "Back to 3D Universe" : "Back to Classic Portfolio"}
    </Link>
  );
}

function ProjectDetailInner({ project }: { project: ProjectData }) {
  const searchParams = useSearchParams();
  const fromUniverse = searchParams.get("from") === "universe";
  const publicProjects = projects.filter((p) => p.public);
  const currentPublicIndex = publicProjects.findIndex((p) => p.id === project.id);
  const prevProject = publicProjects[currentPublicIndex - 1] ?? null;
  const nextProject = publicProjects[currentPublicIndex + 1] ?? null;
  const reduce = useReducedMotion();

  const hasScreens = (project.screenshots?.length ?? 0) > 0;
  const heroScreens = hasScreens ? project.screenshots!.slice(0, 3) : [];
  const galleryScreens = hasScreens ? project.screenshots! : [];

  const fadeIn: Variants = reduce
    ? {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 0.4, ease: "easeOut" } },
      }
    : {
        hidden: { opacity: 0, y: 20 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
        },
      };

  const cs = project.caseStudy;
  const querySuffix = fromUniverse ? "?from=universe" : "?from=classic";

  return (
    <div className="min-h-dvh flex flex-col bg-bg-primary text-text-primary">
      <Navbar />

      <main id="main-content" className="flex-1 pt-28 pb-20 px-5 sm:px-8 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Back link */}
          <motion.div
            initial={reduce ? { opacity: 0 } : { opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.35 }}
            className="mb-12 flex flex-wrap items-center justify-between gap-4"
          >
            <BackLink fromUniverse={fromUniverse} />
            <Link
              href={fromUniverse ? "/?view=classic" : "/?view=universe"}
              className="text-[11px] font-mono uppercase tracking-[0.14em] text-text-tertiary hover:text-nebula-lilac transition-colors"
            >
              {fromUniverse ? "Switch to Classic View" : "Open 3D Universe"}
            </Link>
          </motion.div>

          {/* ========================= HERO ========================= */}
          <section className="pb-20 border-b hairline">
            {hasScreens ? (
              <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                <motion.div
                  variants={fadeIn}
                  initial="hidden"
                  animate="visible"
                  className="lg:col-span-7 lg:order-2"
                >
                  <ScreenTrio screens={heroScreens} priority />
                </motion.div>

                <motion.div
                  variants={fadeIn}
                  initial="hidden"
                  animate="visible"
                  transition={{ delay: 0.1 }}
                  className="lg:col-span-5"
                >
                  <HeroMeta project={project} />
                </motion.div>
              </div>
            ) : (
              <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                <motion.div
                  variants={fadeIn}
                  initial="hidden"
                  animate="visible"
                  className="lg:col-span-6 lg:order-2"
                >
                  <div className="card p-7 sm:p-8 border-[#00E5FF]/25 bg-gradient-to-br from-[#0D152E] via-[#090F22] to-[#1A1030]">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#00E5FF]">
                      Core Product Capabilities
                    </p>
                    <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                      {cs.features.map((feat) => (
                        <li
                          key={feat}
                          className="rounded-xl border border-[#00E5FF]/15 bg-[#060914]/80 px-3.5 py-2.5 text-xs font-medium text-[#F1F5F9] flex items-center gap-2"
                        >
                          <span
                            className="h-2 w-2 rounded-full shrink-0"
                            style={{ backgroundColor: project.accentColor }}
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>

                <motion.div
                  variants={fadeIn}
                  initial="hidden"
                  animate="visible"
                  transition={{ delay: 0.1 }}
                  className="lg:col-span-6 lg:order-1"
                >
                  <HeroMeta project={project} />
                </motion.div>
              </div>
            )}
          </section>

          {/* ===================== GALLERY ========================= */}
          {galleryScreens.length > 0 && (
            <ProjectGallery
              screenshots={galleryScreens}
              sectionNumber="01"
              title={project.galleryTitle ?? "Selected screens"}
              intro={project.galleryIntro}
            />
          )}

          {/* ===================== OVERVIEW & ROLE ========================= */}
          <section className="py-16 sm:py-20 border-b hairline">
            <SectionMarker
              number={hasScreens ? "02" : "01"}
              label="Project Overview"
            />
            <div className="mt-10 grid lg:grid-cols-12 gap-12 lg:gap-16">
              <div className="lg:col-span-8 space-y-8">
                <p className="text-lg sm:text-xl text-text-primary leading-relaxed font-light">
                  {project.overview}
                </p>

                <div className="grid sm:grid-cols-2 gap-6 pt-4 border-t hairline">
                  <div>
                    <p className="meta">Problem Statement</p>
                    <p className="mt-2.5 text-sm text-text-secondary leading-relaxed font-light">
                      {cs.problemStatement}
                    </p>
                  </div>
                  <div>
                    <p className="meta">Objective</p>
                    <p className="mt-2.5 text-sm text-text-secondary leading-relaxed font-light">
                      {cs.objective}
                    </p>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6 pt-4 border-t hairline">
                  <div>
                    <p className="meta">My Role</p>
                    <p className="mt-2 text-sm text-text-primary font-medium">
                      {cs.role}
                    </p>
                  </div>
                  <div>
                    <p className="meta">Target Users</p>
                    <p className="mt-2 text-sm text-text-secondary font-light">
                      {cs.targetUsers}
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-4 flex items-start">
                <StatusBlock project={project} />
              </div>
            </div>
          </section>

          {/* ================= FEATURES & SCOPE ===================== */}
          <section className="py-16 sm:py-20 border-b hairline">
            <SectionMarker
              number={hasScreens ? "03" : "02"}
              label="Features & Scope"
            />
            <div className="mt-10 grid lg:grid-cols-12 gap-10">
              <div className={cs.futureConcepts ? "lg:col-span-7" : "lg:col-span-12"}>
                <p className="meta mb-4">Core Capabilities</p>
                <ul className="grid sm:grid-cols-2 gap-3">
                  {cs.features.map((feat) => (
                    <li
                      key={feat}
                      className="card px-4 py-3 text-sm text-text-primary flex items-start gap-2.5"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-nebula-lilac shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {cs.futureConcepts && (
                <div className="lg:col-span-5">
                  <p className="meta mb-4">Future Product Concepts (Not Implemented)</p>
                  <div className="card p-5 space-y-3">
                    <p className="text-xs text-text-tertiary font-light">
                      These concepts represent future connected capabilities and are
                      explicitly separate from the local SwiftUI playground:
                    </p>
                    <ul className="space-y-2">
                      {cs.futureConcepts.map((concept) => (
                        <li
                          key={concept}
                          className="text-sm text-text-secondary font-light flex items-start gap-2.5"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-nebula-pink shrink-0" />
                          <span>{concept}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* ================= RESEARCH, FLOWS & IA ===================== */}
          <section className="py-16 sm:py-20 border-b hairline">
            <SectionMarker
              number={hasScreens ? "04" : "03"}
              label="Architecture, Flows & Research"
            />
            <div className="mt-10 grid lg:grid-cols-12 gap-10">
              <div className="lg:col-span-6 space-y-6">
                <div>
                  <p className="meta mb-3">User Flows</p>
                  <ul className="space-y-3">
                    {cs.userFlows.map((flow) => (
                      <li
                        key={flow}
                        className="card p-4 text-sm text-text-secondary font-light leading-relaxed"
                      >
                        {flow}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="meta mb-2">Research &amp; Observations</p>
                  <p className="text-sm text-text-secondary font-light leading-relaxed">
                    {cs.researchAndObservations}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-6">
                <div>
                  <p className="meta mb-3">Information Architecture</p>
                  <ul className="space-y-2.5">
                    {cs.informationArchitecture.map((item, idx) => (
                      <li
                        key={item}
                        className="flex items-center gap-3 border-t hairline py-3 text-sm text-text-primary"
                      >
                        <span className="index-label">0{idx + 1}</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="meta mb-2">Wireframes &amp; Prototypes</p>
                  <p className="text-sm text-text-secondary font-light leading-relaxed">
                    {cs.wireframesNote}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* ================= DESIGN DECISIONS & IMPLEMENTATION ===================== */}
          <section className="py-16 sm:py-20 border-b hairline">
            <SectionMarker
              number={hasScreens ? "05" : "04"}
              label="Design Decisions & Implementation"
            />
            <div className="mt-10 grid lg:grid-cols-2 gap-10">
              <div className="space-y-4">
                <p className="meta">Important Design Decisions</p>
                {cs.designDecisions.map((d) => (
                  <div key={d.title} className="card p-5">
                    <h3 className="text-base font-semibold text-text-primary">
                      {d.title}
                    </h3>
                    <p className="mt-2 text-sm text-text-secondary font-light leading-relaxed">
                      {d.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="space-y-4">
                <p className="meta">Implementation Details</p>
                {cs.implementationDetails.map((impl) => (
                  <div key={impl.title} className="card p-5">
                    <h3 className="text-base font-semibold text-text-primary">
                      {impl.title}
                    </h3>
                    <p className="mt-2 text-sm text-text-secondary font-light leading-relaxed">
                      {impl.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-10 pt-8 border-t hairline">
              <p className="meta mb-3">Challenges &amp; Learnings</p>
              <ul className="grid sm:grid-cols-2 gap-4">
                {cs.challengesAndLearnings.map((item) => (
                  <li
                    key={item}
                    className="text-sm text-text-secondary font-light leading-relaxed flex items-start gap-2.5"
                  >
                    <span className="mt-2 h-1 w-1 rounded-full bg-nebula-lilac shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* ==================== TECHNOLOGIES ====================== */}
          <section className="py-16 sm:py-20 border-b hairline">
            <SectionMarker
              number={hasScreens ? "06" : "05"}
              label="Technologies"
            />
            <div className="mt-10">
              {project.techStack.map((tech, i) => {
                const Icon = techIconMap[tech.name] ?? Sparkles;
                return (
                  <motion.div
                    key={tech.name}
                    variants={fadeIn}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ delay: i * 0.05, duration: 0.5 }}
                    className="group grid sm:grid-cols-12 gap-3 sm:gap-8 py-5 border-t hairline items-baseline"
                  >
                    <span className="sm:col-span-3 flex items-center gap-2.5">
                      <Icon
                        size={13}
                        className="text-text-tertiary group-hover:text-nebula-lilac transition-colors"
                      />
                      <span className="text-base font-semibold text-text-primary">
                        {tech.name}
                      </span>
                    </span>
                    <span className="sm:col-span-9 text-sm text-text-secondary font-light">
                      {tech.role}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </section>

          {/* ================= PREV / NEXT ========================== */}
          <div className="pt-10 flex flex-wrap items-center justify-between gap-4">
            <BackLink fromUniverse={fromUniverse} />

            <div className="flex items-center gap-3">
              {prevProject && (
                <Link
                  href={`${prevProject.slug}${querySuffix}`}
                  className="group inline-flex items-center gap-2 text-[11px] font-mono tracking-[0.06em] uppercase text-text-tertiary hover:text-text-primary transition-colors"
                >
                  <ArrowLeft
                    size={12}
                    className="transition-transform duration-200 group-hover:-translate-x-1"
                  />
                  {prevProject.title}
                </Link>
              )}
              {prevProject && nextProject && (
                <span className="text-[#11131A]/20" aria-hidden="true">
                  /
                </span>
              )}
              {nextProject && (
                <Link
                  href={`${nextProject.slug}${querySuffix}`}
                  className="group inline-flex items-center gap-2 text-[11px] font-mono tracking-[0.06em] uppercase text-text-tertiary hover:text-text-primary transition-colors"
                >
                  {nextProject.title}
                  <ArrowRight
                    size={12}
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  />
                </Link>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default function ProjectDetail({ project }: { project: ProjectData }) {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-bg-primary" />}>
      <ProjectDetailInner project={project} />
    </Suspense>
  );
}

function HeroMeta({ project }: { project: ProjectData }) {
  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <span className="index-label">PROJECT / {project.number}</span>
        <StatusPill project={project} />
      </div>

      <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl font-semibold tracking-[-0.03em] leading-[1.02] text-text-primary">
        {project.title}
      </h1>

      <p className="mt-4 text-xl sm:text-2xl text-text-secondary font-medium leading-snug">
        {project.subtitle}
      </p>

      <p className="mt-6 max-w-xl text-base text-text-secondary leading-relaxed font-light">
        {project.summary}
      </p>

      <div className="mt-8 flex flex-wrap gap-2">
        {project.technologies.map((tech) => (
          <span key={tech} className="chip chip-sm">
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}

function StatusPill({ project }: { project: ProjectData }) {
  if (project.statusType === "recognition") {
    return (
      <span className="inline-flex items-center gap-1.5 text-[10px] font-mono tracking-wider uppercase text-text-tertiary">
        <Award size={12} className="text-nebula-lilac" />
        {project.statusLabel}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-[10px] font-mono tracking-wider uppercase text-text-tertiary">
      <Lock size={12} className="text-nebula-lilac" />
      {project.statusLabel}
    </span>
  );
}

function StatusBlock({ project }: { project: ProjectData }) {
  const Icon = project.statusType === "recognition" ? Award : Lock;
  return (
    <div className="w-full">
      <div className="border-t hairline pt-5">
        <span className="index-label">STATUS</span>
        {project.logo && (
          <Image
            src={project.logo}
            alt={project.logoAlt ?? `${project.title} logo`}
            width={96}
            height={96}
            sizes="48px"
            className={`mt-4 h-12 w-12 bg-black ${
              project.logoShape === "rounded" ? "rounded-[24%]" : "rounded-full"
            }`}
          />
        )}
        <p className="mt-2 text-base sm:text-lg font-semibold text-text-primary">
          {project.statusLabel}
        </p>
        <p className="mt-1.5 text-sm text-text-secondary font-light leading-relaxed">
          {project.caseStudy.releaseStatusNote}
        </p>
        <div className="mt-4 flex h-9 w-9 items-center justify-center rounded-lg border border-nebula-lilac/30 bg-nebula-lilac/10">
          <Icon size={16} className="text-nebula-lilac" />
        </div>
        {project.url && (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 mt-5 text-xs font-mono tracking-[0.1em] uppercase text-nebula-lilac hover:text-text-primary transition-colors"
          >
            <Globe size={12} />
            <span className="relative">
              View it live
              <span className="absolute -bottom-1 left-0 h-px w-full bg-nebula-lilac/30" />
            </span>
          </a>
        )}
      </div>
    </div>
  );
}

function SectionMarker({ number, label }: { number: string; label: string }) {
  return (
    <div className="flex items-center gap-4">
      <span className="index-label">{number}</span>
      <span className="hairline-bg h-px w-10" aria-hidden="true" />
      <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-text-tertiary">
        {label}
      </h2>
      <span className="hairline-bg h-px flex-1" aria-hidden="true" />
    </div>
  );
}
