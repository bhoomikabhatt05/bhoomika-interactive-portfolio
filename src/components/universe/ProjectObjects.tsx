"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { ProjectData } from "@/data/projects";

interface ProjectObjectsProps {
  projects: ProjectData[];
  selectedProjectId: string | null;
  onSelectProject: (project: ProjectData) => void;
  reducedMotion: boolean;
}

const PROJECT_POSITIONS: Record<string, [number, number, number]> = {
  "b-easy": [-0.45, 2.05, -2.0],
  safeher: [0.55, 2.15, -2.0],
  lumacare: [1.55, 1.95, -2.0],
};

function ProjectArtifact({
  project,
  position,
  isSelected,
  onSelect,
  reducedMotion,
  index,
}: {
  project: ProjectData;
  position: [number, number, number];
  isSelected: boolean;
  onSelect: () => void;
  reducedMotion: boolean;
  index: number;
}) {
  const [hovered, setHovered] = useState(false);
  const groupRef = useRef<THREE.Group>(null);
  const wireRef = useRef<THREE.Mesh>(null);

  const holoTexture = useMemo(() => {
    if (typeof document === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 340;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    ctx.fillStyle = "rgba(6, 15, 34, 0.88)";
    ctx.fillRect(0, 0, 256, 340);

    const accent = project.accentColor || "#00E5FF";
    ctx.strokeStyle = accent;
    ctx.lineWidth = 6;
    ctx.strokeRect(8, 8, 240, 324);

    ctx.fillStyle = accent;
    ctx.font = "bold 18px monospace";
    ctx.fillText(`PROJECT ${project.number}`, 26, 50);

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "bold 28px sans-serif";
    ctx.fillText(project.title, 26, 92);

    ctx.fillStyle = "#94A3B8";
    ctx.font = "14px monospace";
    project.technologies.slice(0, 3).forEach((t, i) => {
      ctx.fillText(`• ${t}`, 26, 145 + i * 28);
    });

    // Circuit bar graphic
    ctx.fillStyle = accent;
    ctx.fillRect(26, 255, 140, 8);
    ctx.fillRect(26, 275, 195, 8);
    ctx.fillRect(26, 295, 95, 8);

    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, [project]);

  useEffect(() => {
    return () => {
      holoTexture?.dispose();
      document.body.style.cursor = "auto";
    };
  }, [holoTexture]);

  useFrame(({ clock }) => {
    if (reducedMotion) return;
    const t = clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.position.y =
        position[1] + Math.sin(t * 1.3 + index * 1.7) * 0.08;
      groupRef.current.rotation.y = Math.sin(t * 0.6 + index) * 0.25;
    }
    if (wireRef.current) {
      wireRef.current.rotation.y = t * 0.5;
      wireRef.current.rotation.x = t * 0.3;
    }
  });

  const active = hovered || isSelected;
  const accent = project.accentColor || "#00E5FF";

  return (
    <group
      ref={groupRef}
      position={position}
      scale={active ? 1.12 : 1}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={(e) => {
        e.stopPropagation();
        setHovered(false);
        document.body.style.cursor = "auto";
      }}
    >
      {project.id === "b-easy" ? (
        <group>
          {/* Floating Holographic UI Card */}
          <mesh>
            <planeGeometry args={[0.56, 0.74]} />
            {holoTexture ? (
              <meshBasicMaterial map={holoTexture} side={THREE.DoubleSide} />
            ) : (
              <meshBasicMaterial color={accent} />
            )}
          </mesh>
          <mesh ref={wireRef} position={[0, 0, -0.08]}>
            <octahedronGeometry args={[0.42, 0]} />
            <meshBasicMaterial color="#00E5FF" wireframe transparent opacity={0.45} />
          </mesh>
        </group>
      ) : project.id === "safeher" ? (
        <group>
          {/* Wireframe-Caged Neon Crystal */}
          <mesh>
            <octahedronGeometry args={[0.32, 0]} />
            <meshStandardMaterial
              color="#FF4FD8"
              emissive="#FF4FD8"
              emissiveIntensity={active ? 0.85 : 0.45}
              roughness={0.2}
              metalness={0.5}
            />
          </mesh>
          <mesh ref={wireRef}>
            <icosahedronGeometry args={[0.46, 0]} />
            <meshBasicMaterial color="#00E5FF" wireframe transparent opacity={0.65} />
          </mesh>
        </group>
      ) : (
        <group>
          {/* Emerald Wellbeing Orb for LumaCare */}
          <mesh>
            <sphereGeometry args={[0.28, 28, 28]} />
            <meshStandardMaterial
              color="#10B981"
              emissive="#10B981"
              emissiveIntensity={active ? 0.85 : 0.4}
              roughness={0.2}
              metalness={0.35}
            />
          </mesh>
          <mesh ref={wireRef}>
            <torusGeometry args={[0.42, 0.018, 12, 40]} />
            <meshBasicMaterial color="#34D399" />
          </mesh>
        </group>
      )}

      <Html position={[0, 0.62, 0]} center distanceFactor={6}>
        <div
          className={`pointer-events-none select-none whitespace-nowrap rounded-full border px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.15em] transition-all duration-200 ${
            active
              ? "border-transparent text-[#060914] shadow-[0_0_24px_rgba(0,229,255,0.6)]"
              : "border-[#00E5FF]/40 bg-[#060914]/90 text-[#F1F5F9]"
          }`}
          style={active ? { backgroundColor: accent } : undefined}
        >
          {project.number} · {project.title}
        </div>
      </Html>
    </group>
  );
}

export default function ProjectObjects({
  projects,
  selectedProjectId,
  onSelectProject,
  reducedMotion,
}: ProjectObjectsProps) {
  const visibleProjects = projects.filter((p) => p.public);
  return (
    <group>
      {visibleProjects.map((project, index) => {
        const pos = PROJECT_POSITIONS[project.id] ?? [0.8 + index * 1.1, 2.0, -2.0];
        return (
          <ProjectArtifact
            key={project.id}
            project={project}
            position={pos}
            isSelected={selectedProjectId === project.id}
            onSelect={() => onSelectProject(project)}
            reducedMotion={reducedMotion}
            index={index}
          />
        );
      })}
    </group>
  );
}
