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
    <div className="min-h-dvh w-full bg-[#060914] px-5 pt-24 pb-16 relative overflow-x-hidden">
      <div className="relative z-10 mx-auto max-w-2xl space-y-6">
        <div className="card p-5">
          <div className="flex items-center justify-between gap-3">
            <span className="kicker">Space Observatory</span>
            {webglUnavailable && (
              <span className="rounded-full border border-[#FF4FD8]/40 bg-[#FF4FD8]/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#FF4FD8]">
                2D Fallback Mode
              </span>
            )}
          </div>
          <h1 className="mt-3 text-2xl font-semibold tracking-tight text-[#F1F5F9]">
            {siteConfig.name}
          </h1>
          <p className="mt-1.5 text-sm text-[#94A3B8]">
            {siteConfig.headline}
          </p>
          <p className="mt-3 text-xs font-mono text-[#64748B]">
            Select any module below to explore projects, experience, and contact details.
          </p>
        </div>

        <div>
          <p className="meta mb-3">Selected Projects</p>
          <div className="grid gap-3">
            {visibleProjects.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => onSelectProject(project)}
                className="group card w-full text-left p-4 transition-all hover:border-[#00E5FF]/50 cursor-pointer"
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
                <h2 className="mt-2 text-lg font-semibold text-[#F1F5F9] group-hover:text-[#00E5FF] transition-colors">
                  {project.title}
                </h2>
                <p className="mt-1 text-xs text-[#94A3B8] line-clamp-2">
                  {project.summary}
                </p>
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="meta mb-3">Observatory Modules</p>
          <div className="grid grid-cols-2 gap-3">
            {[
              { id: "about" as const, label: "About Me", icon: User, color: "#00E5FF", sub: "Background & Focus" },
              { id: "experience" as const, label: "Experience", icon: Briefcase, color: "#10B981", sub: "Infosys & Apple" },
              { id: "skills" as const, label: "Skills", icon: Cpu, color: "#FBBF24", sub: "iOS & Engineering" },
              { id: "contact" as const, label: "Contact", icon: Mail, color: "#FF4FD8", sub: "Email & Profiles" },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectPanel(item.id)}
                  className="card flex flex-col items-start p-4 text-left transition-all hover:border-[#00E5FF]/45 cursor-pointer"
                >
                  <Icon size={18} style={{ color: item.color }} />
                  <span className="mt-3 text-sm font-semibold text-[#F1F5F9]">
                    {item.label}
                  </span>
                  <span className="mt-0.5 text-[11px] text-[#64748B]">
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
            <FolderGit2 size={14} className="text-[#00E5FF]" />
            <span>Switch to Classic 2D Portfolio</span>
          </button>
        </div>
      </div>
    </div>
  );
}
