"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useState } from "react";
import {
  Briefcase,
  Cpu,
  FolderKanban,
  Layers,
  Mail,
  Pause,
  Play,
  RotateCcw,
  User,
} from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { projects, ProjectData } from "@/data/projects";
import { siteConfig } from "@/data/siteConfig";
import AboutPanel from "@/components/panels/AboutPanel";
import ExperiencePanel from "@/components/panels/ExperiencePanel";
import SkillsPanel from "@/components/panels/SkillsPanel";
import ContactPanel from "@/components/panels/ContactPanel";
import ProjectPreviewModal from "@/components/panels/ProjectPreviewModal";
import MobileOrbitalView from "./MobileOrbitalView";
import LoadingScreen from "./LoadingScreen";
import { PanelType, UniverseTarget } from "./types";

const UniverseCanvas = dynamic(() => import("./UniverseCanvas"), {
  ssr: false,
  loading: () => <LoadingScreen onSwitchToClassic={() => {}} />,
});

interface UniverseExperienceProps {
  onSwitchToClassic: () => void;
}

export default function UniverseExperience({
  onSwitchToClassic,
}: UniverseExperienceProps) {
  const prefersReduced = Boolean(useReducedMotion());
  const [motionPaused, setMotionPaused] = useState(false);
  const [activePanel, setActivePanel] = useState<PanelType>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null);
  const [activeTarget, setActiveTarget] = useState<UniverseTarget>("overview");
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);
  const [webglUnavailable, setWebglUnavailable] = useState(false);
  const [projectsMenuOpen, setProjectsMenuOpen] = useState(false);

  const visibleProjects = projects.filter((p) => p.public);

  useEffect(() => {
    const updateViewport = () => {
      const w = window.innerWidth;
      setIsMobile(w < 768);
      setIsTablet(w >= 768 && w < 1024);
    };
    updateViewport();
    window.addEventListener("resize", updateViewport);
    return () => window.removeEventListener("resize", updateViewport);
  }, []);

  const handleSelectPanel = useCallback((panel: Exclude<PanelType, null>) => {
    setSelectedProject(null);
    setProjectsMenuOpen(false);
    setActivePanel(panel);
    if (panel === "about" || panel === "experience" || panel === "skills" || panel === "contact") {
      setActiveTarget(panel);
    }
  }, []);

  const handleSelectProject = useCallback((project: ProjectData) => {
    setActivePanel(null);
    setProjectsMenuOpen(false);
    setSelectedProject(project);
    const targetKey = `project:${project.id}` as UniverseTarget;
    setActiveTarget(targetKey);
  }, []);

  const handleResetView = useCallback(() => {
    setActivePanel(null);
    setSelectedProject(null);
    setProjectsMenuOpen(false);
    setActiveTarget("overview");
  }, []);

  const effectiveReducedMotion = prefersReduced || motionPaused;
  const show2DOrbital = isMobile || webglUnavailable;

  return (
    <div className="relative min-h-dvh w-full bg-[#FAF8F5] text-[#11131A]">
      {/* Top HUD Bar */}
      <header className="fixed top-0 left-0 right-0 z-30 px-4 py-3 sm:px-6 sm:py-4 pointer-events-none">
        <div className="mx-auto max-w-7xl flex items-center justify-between gap-3">
          <div className="pointer-events-auto flex items-center gap-3 rounded-full hud-glass px-4 py-2">
            <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-tr from-[#2563EB] to-[#F43F5E]" />
            <span className="text-xs sm:text-sm font-semibold tracking-tight text-[#11131A]">
              {siteConfig.name}
            </span>
            <span className="hidden md:inline font-mono text-[10px] uppercase tracking-[0.18em] text-[#6E7587]">
              · Interactive Studio
            </span>
          </div>

          <div className="pointer-events-auto flex items-center gap-2">
            {!show2DOrbital && (
              <>
                <button
                  type="button"
                  onClick={() => setMotionPaused((p) => !p)}
                  aria-label={motionPaused ? "Resume 3D motion" : "Pause 3D motion"}
                  title={motionPaused ? "Resume motion" : "Pause motion"}
                  className="hud-glass rounded-full p-2.5 text-[#474D5D] hover:text-[#2563EB] transition-colors cursor-pointer"
                >
                  {motionPaused ? <Play size={14} /> : <Pause size={14} />}
                </button>

                <button
                  type="button"
                  onClick={handleResetView}
                  aria-label="Reset camera view"
                  title="Reset view"
                  className="hud-glass rounded-full p-2.5 text-[#474D5D] hover:text-[#2563EB] transition-colors cursor-pointer"
                >
                  <RotateCcw size={14} />
                </button>
              </>
            )}

            <button
              type="button"
              onClick={onSwitchToClassic}
              className="hud-glass inline-flex items-center gap-2 rounded-full px-3.5 py-2 font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] text-[#11131A] hover:text-[#2563EB] transition-colors cursor-pointer"
            >
              <Layers size={13} className="text-[#2563EB]" />
              <span>Classic View</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main 3D Scene or Intentional 2D Mobile/Fallback View */}
      {show2DOrbital ? (
        <MobileOrbitalView
          projects={visibleProjects}
          webglUnavailable={webglUnavailable}
          onSelectPanel={handleSelectPanel}
          onSelectProject={handleSelectProject}
          onSwitchToClassic={onSwitchToClassic}
        />
      ) : (
        <UniverseCanvas
          projects={visibleProjects}
          activeTarget={activeTarget}
          selectedProjectId={selectedProject?.id ?? null}
          reducedMotion={effectiveReducedMotion}
          isTablet={isTablet}
          onSelectPanel={handleSelectPanel}
          onSelectProject={handleSelectProject}
          onSwitchToClassic={onSwitchToClassic}
          onWebGLUnavailable={() => setWebglUnavailable(true)}
        />
      )}

      {/* Subtle interaction hint on desktop */}
      {!show2DOrbital && !activePanel && !selectedProject && (
        <div className="pointer-events-none fixed bottom-20 left-1/2 -translate-x-1/2 z-20 hidden md:block">
          <p className="rounded-full border border-[#11131A]/10 bg-white/85 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#474D5D] shadow-sm backdrop-blur-md">
            Click any 3D station or use the dock below · Drag to orbit
          </p>
        </div>
      )}

      {/* Bottom Accessible Navigation Dock (hidden on mobile where MobileOrbitalView cards handle navigation) */}
      <nav
        aria-label="Universe Navigation"
        className="fixed bottom-4 left-1/2 -translate-x-1/2 z-30 hidden md:block max-w-fit"
      >
        <div className="relative">
          {projectsMenuOpen && (
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-72 rounded-2xl hud-glass p-2 shadow-xl">
              <p className="px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#6E7587]">
                Select Project
              </p>
              {visibleProjects.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => handleSelectProject(p)}
                  className="w-full flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-xs transition-colors hover:bg-[#F1EDE6] cursor-pointer"
                >
                  <div>
                    <p className="font-semibold text-[#11131A]">
                      {p.number} · {p.title}
                    </p>
                    <p className="text-[11px] text-[#6E7587] truncate max-w-[190px]">
                      {p.statusLabel}
                    </p>
                  </div>
                  <span
                    className="h-2.5 w-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: p.accentColor }}
                  />
                </button>
              ))}
            </div>
          )}

          <div className="hud-glass flex items-center justify-center gap-1.5 rounded-full p-1.5">
            <button
              type="button"
              onClick={() => handleSelectPanel("about")}
              aria-pressed={activePanel === "about"}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                activePanel === "about"
                  ? "bg-[#2563EB] text-white"
                  : "text-[#474D5D] hover:text-[#11131A] hover:bg-[#F1EDE6]"
              }`}
            >
              <User size={13} />
              <span>About</span>
            </button>

            <button
              type="button"
              onClick={() => setProjectsMenuOpen((o) => !o)}
              aria-expanded={projectsMenuOpen}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                selectedProject || projectsMenuOpen
                  ? "bg-[#F43F5E] text-white"
                  : "text-[#474D5D] hover:text-[#11131A] hover:bg-[#F1EDE6]"
              }`}
            >
              <FolderKanban size={13} />
              <span>Projects</span>
            </button>

            <button
              type="button"
              onClick={() => handleSelectPanel("experience")}
              aria-pressed={activePanel === "experience"}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                activePanel === "experience"
                  ? "bg-[#10B981] text-white"
                  : "text-[#474D5D] hover:text-[#11131A] hover:bg-[#F1EDE6]"
              }`}
            >
              <Briefcase size={13} />
              <span>Experience</span>
            </button>

            <button
              type="button"
              onClick={() => handleSelectPanel("skills")}
              aria-pressed={activePanel === "skills"}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                activePanel === "skills"
                  ? "bg-[#F59E0B] text-white"
                  : "text-[#474D5D] hover:text-[#11131A] hover:bg-[#F1EDE6]"
              }`}
            >
              <Cpu size={13} />
              <span>Skills</span>
            </button>

            <button
              type="button"
              onClick={() => handleSelectPanel("contact")}
              aria-pressed={activePanel === "contact"}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                activePanel === "contact"
                  ? "bg-[#06B6D4] text-white"
                  : "text-[#474D5D] hover:text-[#11131A] hover:bg-[#F1EDE6]"
              }`}
            >
              <Mail size={13} />
              <span>Contact</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Interactive Panels & Project Preview */}
      <AboutPanel
        open={activePanel === "about"}
        onClose={() => setActivePanel(null)}
      />
      <ExperiencePanel
        open={activePanel === "experience"}
        onClose={() => setActivePanel(null)}
      />
      <SkillsPanel
        open={activePanel === "skills"}
        onClose={() => setActivePanel(null)}
      />
      <ContactPanel
        open={activePanel === "contact"}
        onClose={() => setActivePanel(null)}
      />
      <ProjectPreviewModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
