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
  return (
    <div className="min-h-dvh w-full bg-[#100D20] px-5 pt-24 pb-28 relative overflow-x-hidden">
      {/* Atmospheric cosmic glow */}
      <div
        className="pointer-events-none fixed inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="absolute -top-24 left-1/2 -translate-x-1/2 h-80 w-80 rounded-full opacity-45"
          style={{
            background:
              "radial-gradient(circle, rgba(182,154,255,0.28) 0%, rgba(33,21,58,0.18) 50%, transparent 75%)",
            filter: "blur(55px)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-2xl space-y-6">
        <div className="rounded-2xl border border-[#B69AFF]/20 bg-[#21153A]/45 p-5 backdrop-blur-xl">
          <div className="flex items-center justify-between gap-3">
            <span className="kicker">Orbital Station</span>
            {webglUnavailable && (
              <span className="rounded-full border border-[#E7A9D2]/35 bg-[#E7A9D2]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#E7A9D2]">
                2D Fallback Mode
              </span>
            )}
          </div>
          <h1 className="mt-3 text-2xl font-semibold tracking-tight text-[#F5F1FA]">
            {siteConfig.name}
          </h1>
          <p className="mt-1.5 text-sm text-[#C5BDD6] font-light">
            {siteConfig.headline}
          </p>
          <p className="mt-3 text-xs font-mono text-[#8C82A3]">
            Select any station module below to inspect work, experience, and
            contact details.
          </p>
        </div>

        {/* Project Modules */}
        <div>
          <p className="meta mb-3">Interactive Project Artifacts</p>
          <div className="grid gap-3">
            {projects.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => onSelectProject(project)}
                className="group w-full text-left rounded-2xl border border-[#B69AFF]/20 bg-[#16102C]/90 p-4 transition-all hover:border-[#E7A9D2]/50 hover:bg-[#21153A]/70 cursor-pointer"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="index-label">PROJECT {project.number}</span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[#B69AFF]">
                    {project.statusType === "recognition" ? (
                      <Award size={11} className="text-[#E7A9D2]" />
                    ) : project.statusType === "private" ? (
                      <Lock size={11} />
                    ) : (
                      <Sparkles size={11} />
                    )}
                    {project.statusLabel}
                  </span>
                </div>
                <h2 className="mt-2 text-lg font-semibold text-[#F5F1FA] group-hover:text-[#B69AFF] transition-colors">
                  {project.title}
                </h2>
                <p className="mt-1 text-xs text-[#C5BDD6] font-light line-clamp-2">
                  {project.summary}
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* Station Consoles */}
        <div>
          <p className="meta mb-3">Station Consoles</p>
          <div className="grid grid-cols-2 gap-3">
            {[
              { id: "about" as const, label: "About Me", icon: User, sub: "Background & Focus" },
              { id: "experience" as const, label: "Experience", icon: Briefcase, sub: "Infosys & Apple" },
              { id: "skills" as const, label: "Skills", icon: Cpu, sub: "iOS & Engineering" },
              { id: "contact" as const, label: "Contact", icon: Mail, sub: "Email & Profiles" },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectPanel(item.id)}
                  className="flex flex-col items-start rounded-2xl border border-[#B69AFF]/20 bg-[#16102C]/90 p-4 text-left transition-all hover:border-[#B69AFF]/50 hover:bg-[#21153A]/70 cursor-pointer"
                >
                  <Icon size={18} className="text-[#B69AFF]" />
                  <span className="mt-3 text-sm font-semibold text-[#F5F1FA]">
                    {item.label}
                  </span>
                  <span className="mt-0.5 text-[11px] text-[#8C82A3]">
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
            <FolderGit2 size={14} className="text-[#B69AFF]" />
            <span>Switch to Classic 2D Portfolio</span>
          </button>
        </div>
      </div>
    </div>
  );
}
