"use client";

import {
  Award,
  Briefcase,
  Cpu,
  FolderGit2,
  Lock,
  Mail,
  Sparkles,
  User,
} from "lucide-react";
import { ProjectData } from "@/data/projects";
import { siteConfig } from "@/data/siteConfig";
import { PanelType } from "./types";

interface MobileOrbitalViewProps {
  projects: ProjectData[];
  webglUnavailable: boolean;
  onSelectPanel: (panel: Exclude<PanelType, null>) => void;
  onSelectProject: (project: ProjectData) => void;
  onSwitchToClassic: () => void;
}

export default function MobileOrbitalView({
  projects,
  webglUnavailable,
  onSelectPanel,
  onSelectProject,
  onSwitchToClassic,
}: MobileOrbitalViewProps) {
  const visibleProjects = projects.filter((p) => p.public);

  return (
    <div className="min-h-dvh w-full bg-[#FAF8F5] px-5 pt-24 pb-16 relative overflow-x-hidden">
      <div className="relative z-10 mx-auto max-w-2xl space-y-6">
        <div className="card p-5">
          <div className="flex items-center justify-between gap-3">
            <span className="kicker">Interactive Studio</span>
            {webglUnavailable && (
              <span className="rounded-full border border-[#F43F5E]/30 bg-[#FFF1F2] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#F43F5E]">
                2D Fallback Mode
              </span>
            )}
          </div>
          <h1 className="mt-3 text-2xl font-semibold tracking-tight text-[#11131A]">
            {siteConfig.name}
          </h1>
          <p className="mt-1.5 text-sm text-[#474D5D]">
            {siteConfig.headline}
          </p>
          <p className="mt-3 text-xs font-mono text-[#6E7587]">
            Select any module below to explore projects, experience, and contact details.
          </p>
        </div>

        {/* Project Modules */}
        <div>
          <p className="meta mb-3">Selected Projects</p>
          <div className="grid gap-3">
            {visibleProjects.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => onSelectProject(project)}
                className="group card w-full text-left p-4 transition-all hover:border-[#2563EB]/40 cursor-pointer"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="index-label">PROJECT {project.number}</span>
                  <span
                    className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider"
                    style={{ color: project.accentColor }}
                  >
                    {project.statusType === "recognition" ? (
                      <Award size={11} />
                    ) : project.statusType === "private" ? (
                      <Lock size={11} />
                    ) : (
                      <Sparkles size={11} />
                    )}
                    {project.statusLabel}
                  </span>
                </div>
                <h2 className="mt-2 text-lg font-semibold text-[#11131A] group-hover:text-[#2563EB] transition-colors">
                  {project.title}
                </h2>
                <p className="mt-1 text-xs text-[#474D5D] line-clamp-2">
                  {project.summary}
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* Station Consoles */}
        <div>
          <p className="meta mb-3">Studio Modules</p>
          <div className="grid grid-cols-2 gap-3">
            {[
              { id: "about" as const, label: "About Me", icon: User, color: "#2563EB", sub: "Background & Focus" },
              { id: "experience" as const, label: "Experience", icon: Briefcase, color: "#10B981", sub: "Infosys & Apple" },
              { id: "skills" as const, label: "Skills", icon: Cpu, color: "#F59E0B", sub: "iOS & Engineering" },
              { id: "contact" as const, label: "Contact", icon: Mail, color: "#06B6D4", sub: "Email & Profiles" },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectPanel(item.id)}
                  className="card flex flex-col items-start p-4 text-left transition-all hover:border-[#2563EB]/40 cursor-pointer"
                >
                  <Icon size={18} style={{ color: item.color }} />
                  <span className="mt-3 text-sm font-semibold text-[#11131A]">
                    {item.label}
                  </span>
                  <span className="mt-0.5 text-[11px] text-[#6E7587]">
                    {item.sub}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="pt-2 text-center">
          <button
            type="button"
            onClick={onSwitchToClassic}
            className="btn-ghost w-full text-xs cursor-pointer"
          >
            <FolderGit2 size={14} className="text-[#2563EB]" />
            <span>Switch to Classic 2D Portfolio</span>
          </button>
        </div>
      </div>
    </div>
  );
}
