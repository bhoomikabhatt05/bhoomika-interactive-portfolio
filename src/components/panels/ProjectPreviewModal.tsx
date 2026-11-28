"use client";

import Link from "next/link";
import { ArrowRight, Award, Lock, ShieldCheck, Smartphone, Sparkles } from "lucide-react";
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
                <Award size={12} className="text-[#FF4FD8]" />
              ) : project.statusType === "private" ? (
                <Lock size={12} className="text-[#00E5FF]" />
              ) : (
                <Sparkles size={12} className="text-[#10B981]" />
              )}
              {project.statusLabel}
            </span>
          </div>

          <div className="flex items-start gap-4">
            <span
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-[#060914] shadow-lg"
              style={{ backgroundColor: project.accentColor }}
            >
              {project.id === "safeher" ? (
                <ShieldCheck size={26} />
              ) : (
                <Smartphone size={26} />
              )}
            </span>
            <div>
              <p className="text-base font-medium text-[#F1F5F9]">
                {project.subtitle}
              </p>
              <p className="mt-2 text-sm text-[#94A3B8] font-light leading-relaxed">
                {project.summary}
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-[#00E5FF]/15 bg-[#111936]/60 p-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#64748B]">
              Role
            </p>
            <p className="mt-1 text-sm text-[#F1F5F9]">
              {project.caseStudy.role}
            </p>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#64748B] mb-2.5">
              Key Features
            </p>
            <ul className="grid gap-2 sm:grid-cols-2">
              {project.caseStudy.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2 text-xs sm:text-sm text-[#94A3B8]"
                >
                  <span
                    className="mt-1.5 h-1.5 w-1.5 rounded-full shrink-0"
                    style={{ backgroundColor: project.accentColor }}
                    aria-hidden="true"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#64748B] mb-2.5">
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

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#00E5FF]/15 pt-5">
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
