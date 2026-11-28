"use client";

import { useEffect, useRef, useState } from "react";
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
  "b-easy": [1.05, 1.45, -0.85],
  safeher: [2.35, 1.5, -0.35],
};

function ProjectPlanet({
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
  const planetRef = useRef<THREE.Group>(null);
  const satRef = useRef<THREE.Group>(null);

  useEffect(() => {
    return () => {
      document.body.style.cursor = "auto";
    };
  }, []);

  useFrame(({ clock }) => {
    if (reducedMotion) return;
    const t = clock.getElapsedTime();
    if (planetRef.current) {
      planetRef.current.position.y =
        position[1] + Math.sin(t * 1.2 + index * 1.6) * 0.08;
      planetRef.current.rotation.y = t * 0.28 + index;
    }
    if (satRef.current) {
      satRef.current.rotation.y = -t * 0.9;
    }
  });

  const active = hovered || isSelected;
  const accent = project.accentColor || "#2563EB";

  return (
    <group position={[position[0], 0, position[2]]}>
      {/* Orbital projector pad */}
      <mesh position={[0, 0.05, 0]}>
        <cylinderGeometry args={[0.34, 0.42, 0.1, 28]} />
        <meshStandardMaterial color="#E2E8F0" metalness={0.5} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.105, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.22, 0.29, 32]} />
        <meshBasicMaterial color={accent} transparent opacity={active ? 1 : 0.75} />
      </mesh>

      {/* Planet + Orbiting Satellite */}
      <group
        ref={planetRef}
        position={[0, position[1], 0]}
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
        {/* Planet sphere */}
        <mesh>
          <sphereGeometry args={[0.36, 32, 32]} />
          <meshStandardMaterial
            color={accent}
            emissive={accent}
            emissiveIntensity={active ? 0.35 : 0.15}
            roughness={0.28}
            metalness={0.15}
          />
        </mesh>

        {/* Planetary ring */}
        <mesh rotation={[Math.PI * 0.4, 0.2, 0]}>
          <torusGeometry args={[0.56, 0.025, 14, 56]} />
          <meshStandardMaterial
            color={project.id === "b-easy" ? "#06B6D4" : "#F59E0B"}
            emissive={project.id === "b-easy" ? "#06B6D4" : "#F59E0B"}
            emissiveIntensity={0.35}
          />
        </mesh>

        {/* Orbiting mini satellite (iOS phone for B-Easy, shield crystal for SafeHer) */}
        <group ref={satRef}>
          <mesh position={[0.64, 0.12, 0]}>
            {project.id === "b-easy" ? (
              <boxGeometry args={[0.12, 0.22, 0.03]} />
            ) : (
              <octahedronGeometry args={[0.12, 0]} />
            )}
            <meshStandardMaterial color="#FFFFFF" roughness={0.2} metalness={0.3} />
          </mesh>
        </group>

        <Html position={[0, 0.7, 0]} center distanceFactor={7}>
          <div
            className={`pointer-events-none select-none whitespace-nowrap rounded-full border px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.15em] shadow-md transition-all duration-200 ${
              active
                ? "border-transparent text-white"
                : "border-[#11131A]/15 bg-white/95 text-[#11131A]"
            }`}
            style={active ? { backgroundColor: accent } : undefined}
          >
            {project.number} · {project.title}
          </div>
        </Html>
      </group>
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
        const pos = PROJECT_POSITIONS[project.id] ?? [1.1 + index * 1.1, 1.45, -0.6];
        return (
          <ProjectPlanet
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
