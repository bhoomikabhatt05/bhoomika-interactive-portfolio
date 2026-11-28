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
  "b-easy": [1.65, 1.35, -0.85],
  safeher: [2.75, 1.45, -0.35],
  lumacare: [0.55, 1.4, -1.25],
};

function ProjectOrb({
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
  const ringRef = useRef<THREE.Mesh>(null);

  useEffect(() => {
    return () => {
      document.body.style.cursor = "auto";
    };
  }, []);

  useFrame(({ clock }) => {
    if (reducedMotion) return;
    const t = clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.position.y = position[1] + Math.sin(t * 1.2 + index * 1.5) * 0.08;
      groupRef.current.rotation.y = t * 0.25 + index;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.45;
    }
  });

  const active = hovered || isSelected;
  const accent = project.accentColor || "#B69AFF";

  return (
    <group position={[position[0], 0, position[2]]}>
      {/* Subtle floor projector pedestal */}
      <mesh position={[0, 0.04, 0]}>
        <cylinderGeometry args={[0.32, 0.38, 0.08, 24]} />
        <meshStandardMaterial color="#21153A" metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.085, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.22, 0.28, 32]} />
        <meshBasicMaterial color={accent} transparent opacity={active ? 0.9 : 0.45} />
      </mesh>

      {/* Floating interactive artifact */}
      <group
        ref={groupRef}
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
        {project.id === "b-easy" && (
          <mesh>
            <boxGeometry args={[0.34, 0.62, 0.07]} />
            <meshStandardMaterial
              color="#21153A"
              emissive={accent}
              emissiveIntensity={active ? 0.75 : 0.35}
              metalness={0.65}
              roughness={0.22}
            />
          </mesh>
        )}

        {project.id === "safeher" && (
          <mesh>
            <octahedronGeometry args={[0.34, 0]} />
            <meshStandardMaterial
              color="#2A1944"
              emissive={accent}
              emissiveIntensity={active ? 0.8 : 0.35}
              metalness={0.55}
              roughness={0.2}
            />
          </mesh>
        )}

        {project.id === "lumacare" && (
          <mesh>
            <icosahedronGeometry args={[0.3, 1]} />
            <meshStandardMaterial
              color="#1F153B"
              emissive={accent}
              emissiveIntensity={active ? 0.8 : 0.35}
              metalness={0.5}
              roughness={0.25}
            />
          </mesh>
        )}

        {/* Orbital halo ring */}
        <mesh ref={ringRef} rotation={[Math.PI * 0.38, 0.2, 0]}>
          <torusGeometry args={[0.48, 0.015, 12, 48]} />
          <meshBasicMaterial color={accent} transparent opacity={active ? 0.95 : 0.5} />
        </mesh>

        <Html position={[0, 0.62, 0]} center distanceFactor={7}>
          <div
            className={`pointer-events-none select-none whitespace-nowrap rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] transition-all duration-200 ${
              active
                ? "border-[#E7A9D2] bg-[#21153A]/95 text-[#F5F1FA] shadow-[0_0_20px_rgba(182,154,255,0.38)]"
                : "border-[#B69AFF]/30 bg-[#100D20]/80 text-[#C5BDD6]"
            }`}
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
  return (
    <group>
      {projects.map((project, index) => {
        const pos = PROJECT_POSITIONS[project.id] ?? [1.5 + index * 0.9, 1.4, -0.5];
        return (
          <ProjectOrb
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
