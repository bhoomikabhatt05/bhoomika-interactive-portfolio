"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Award, Lock, Sparkles } from "lucide-react";
import { ProjectData } from "@/data/projects";
import CosmicDialog from "./CosmicDialog";

interface ProjectPreviewModalProps {
  project: ProjectData | null;
  onClose: () => void;
}

export default function ProjectPreviewModal({
  project,
  onClose,
}: ProjectPreviewModalProps) {
  return (
    <CosmicDialog
      open={Boolean(project)}
      onClose={onClose}
      kicker={project ? `Project ${project.number}` : "Project"}
      title={project?.title ?? ""}
      maxWidthClass="max-w-2xl"
    >
      {project && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="chip">
              {project.statusType === "recognition" ? (
                <Award size={12} className="text-[#E7A9D2]" />
              ) : project.statusType === "private" ? (
                <Lock size={12} className="text-[#B69AFF]" />
              ) : (
                <Sparkles size={12} className="text-[#B69AFF]" />
              )}
              {project.statusLabel}
            </span>
          </div>

          <div className="flex items-start gap-4">
            {project.logo && (
              <Image
                src={project.logo}
                alt={project.logoAlt ?? `${project.title} logo`}
                width={64}
                height={64}
                className={`h-16 w-16 shrink-0 bg-black border border-[#B69AFF]/20 ${
                  project.logoShape === "rounded" ? "rounded-[24%]" : "rounded-full"
                }`}
              />
            )}
            <div>
              <p className="text-base font-medium text-[#F5F1FA]">
                {project.subtitle}
              </p>
              <p className="mt-2 text-sm text-[#C5BDD6] font-light leading-relaxed">
                {project.summary}
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-[#B69AFF]/15 bg-[#21153A]/40 p-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8C82A3]">
              Role
            </p>
            <p className="mt-1 text-sm text-[#F5F1FA]">
              {project.caseStudy.role}
            </p>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8C82A3] mb-2.5">
              Key Features
            </p>
            <ul className="grid gap-2 sm:grid-cols-2">
              {project.caseStudy.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2 text-xs sm:text-sm text-[#C5BDD6]"
                >
                  <span
                    className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#B69AFF] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8C82A3] mb-2.5">
              Verified Technologies
            </p>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span key={tech} className="chip chip-sm">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#B69AFF]/15 pt-5">
            <button
              type="button"
              onClick={onClose}
              className="btn-ghost text-xs cursor-pointer"
            >
              Return to Station
            </button>

            <Link
              href={`${project.slug}?from=universe`}
              className="btn-primary text-xs group"
            >
              <span>Explore Case Study</span>
              <ArrowRight
                size={14}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      )}
    </CosmicDialog>
  );
}
