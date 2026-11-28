"use client";

import { useEffect, useMemo, useState } from "react";
import { Html, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { PanelType } from "./types";

interface WorkstationProps {
  onSelectPanel: (panel: Exclude<PanelType, null>) => void;
  onOpenProjects: () => void;
}

export default function Workstation({
  onSelectPanel,
  onOpenProjects,
}: WorkstationProps) {
  const [hoveredTarget, setHoveredTarget] = useState<string | null>(null);

  // Main Monitor: SwiftUI / Xcode IDE + Projects Showcase
  const ideTexture = useMemo(() => {
    if (typeof document === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = 768;
    canvas.height = 440;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    ctx.fillStyle = "#12182B";
    ctx.fillRect(0, 0, 768, 440);

    ctx.fillStyle = "#1E2540";
    ctx.fillRect(0, 0, 768, 36);
    ["#F0A6CA", "#FDBA74", "#B8A9E8"].forEach((c, i) => {
      ctx.beginPath();
      ctx.arc(20 + i * 16, 18, 5, 0, Math.PI * 2);
      ctx.fillStyle = c;
      ctx.fill();
    });
    ctx.fillStyle = "#C8BED8";
    ctx.font = "13px monospace";
    ctx.fillText("PortfolioWorkspace.xcodeproj — SwiftUI", 82, 22);

    ctx.fillStyle = "#161C33";
    ctx.fillRect(0, 36, 165, 404);
    const files = [
      "B-EasyApp.swift",
      "SafeHerView.swift",
      "LumaCareVM.swift",
      "CoreMLModel.swift",
      "CocoPetAI.swift",
    ];
    files.forEach((f, i) => {
      ctx.fillStyle = i === 0 ? "#FDBA74" : "#9A90B0";
      ctx.font = "12px monospace";
      ctx.fillText(f, 16, 72 + i * 28);
    });

    const codeLines = [
      { t: "import SwiftUI", c: "#F0A6CA" },
      { t: "import CoreML", c: "#F0A6CA" },
      { t: "", c: "#fff" },
      { t: "struct SelectedWork: View {", c: "#FDBA74" },
      { t: '  let projects = ["B-Easy", "SafeHer", "LumaCare"]', c: "#B8A9E8" },
      { t: '  let role = "iOS & Software Engineer"', c: "#FAF3E8" },
      { t: "  var body: some View {", c: "#FAF3E8" },
      { t: "    VStack(alignment: .leading) {", c: "#C8BED8" },
      { t: '      Text("Click to inspect Projects")', c: "#FDBA74" },
      { t: "    }", c: "#C8BED8" },
      { t: "  }", c: "#FAF3E8" },
      { t: "}", c: "#FDBA74" },
    ];
    ctx.font = "13px monospace";
    codeLines.forEach((line, i) => {
      ctx.fillStyle = line.c;
      ctx.fillText(line.t, 185, 72 + i * 26);
    });

    ctx.fillStyle = "#1E2540";
    ctx.fillRect(545, 56, 200, 360);
    ctx.strokeStyle = "rgba(253, 186, 116, 0.4)";
    ctx.strokeRect(545, 56, 200, 360);
    ctx.fillStyle = "#FDBA74";
    ctx.font = "bold 11px monospace";
    ctx.fillText("SELECTED WORK", 565, 84);
    ctx.fillStyle = "#FAF3E8";
    ctx.font = "bold 16px sans-serif";
    ctx.fillText("B-Easy · SafeHer", 565, 118);
    ctx.fillStyle = "#C8BED8";
    ctx.font = "12px sans-serif";
    ctx.fillText("LumaCare · SwiftUI", 565, 146);

    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, []);

  // Secondary Monitor: Projects Cards
  const projectsTexture = useMemo(() => {
    if (typeof document === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 380;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    ctx.fillStyle = "#12182B";
    ctx.fillRect(0, 0, 512, 380);
    ctx.fillStyle = "#FDBA74";
    ctx.font = "bold 14px monospace";
    ctx.fillText("PROJECTS // SELECTED WORK", 26, 42);

    const cards = [
      { title: "01 · B-Easy", sub: "Voice & Text Retail iOS", col: "#FDBA74" },
      { title: "02 · SafeHer", sub: "Swift Student Challenge", col: "#F0A6CA" },
      { title: "03 · LumaCare", sub: "Wellbeing · SwiftUI", col: "#B8A9E8" },
    ];
    cards.forEach((card, i) => {
      const y = 70 + i * 94;
      ctx.fillStyle = "#1C233D";
      ctx.fillRect(26, y, 460, 78);
      ctx.strokeStyle = card.col;
      ctx.lineWidth = 2;
      ctx.strokeRect(26, y, 460, 78);
      ctx.fillStyle = "#FAF3E8";
      ctx.font = "bold 18px sans-serif";
      ctx.fillText(card.title, 44, y + 34);
      ctx.fillStyle = "#C8BED8";
      ctx.font = "13px monospace";
      ctx.fillText(card.sub, 44, y + 58);
    });

    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, []);

  // Back-Wall Experience Timeline Display
  const expWallTexture = useMemo(() => {
    if (typeof document === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 320;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    ctx.fillStyle = "#181C33";
    ctx.fillRect(0, 0, 512, 320);
    ctx.strokeStyle = "rgba(253, 186, 116, 0.5)";
    ctx.lineWidth = 3;
    ctx.strokeRect(10, 10, 492, 300);

    ctx.fillStyle = "#FDBA74";
    ctx.font = "bold 15px monospace";
    ctx.fillText("EXPERIENCE TIMELINE", 28, 48);

    const items = [
      "• Infosys Limited, Mysuru",
      "  iOS Developer Intern (Jun 2026 – Present)",
      "• Apple & Infosys Dev Centre",
      "  iOS Dev Program (Aug 2025 – Present)",
    ];
    ctx.fillStyle = "#FAF3E8";
    ctx.font = "15px monospace";
    items.forEach((item, i) => {
      ctx.fillStyle = i % 2 === 0 ? "#FAF3E8" : "#C8BED8";
      ctx.fillText(item, 28, 102 + i * 44);
    });

    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, []);

  // Right-Wall Technical Skills Matrix Display
  const skillsWallTexture = useMemo(() => {
    if (typeof document === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 320;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    ctx.fillStyle = "#181C33";
    ctx.fillRect(0, 0, 512, 320);
    ctx.strokeStyle = "rgba(184, 169, 232, 0.5)";
    ctx.lineWidth = 3;
    ctx.strokeRect(10, 10, 492, 300);

    ctx.fillStyle = "#B8A9E8";
    ctx.font = "bold 15px monospace";
    ctx.fillText("TECHNICAL SKILLS MATRIX", 28, 48);

    const items = [
      "• Swift · SwiftUI · UIKit · Core ML",
      "• C++ · Python · TypeScript · SQL",
      "• DSA · OOP · System Design",
      "• REST APIs · Supabase · Git · Xcode",
    ];
    ctx.fillStyle = "#FAF3E8";
    ctx.font = "15px monospace";
    items.forEach((item, i) => {
      ctx.fillText(item, 28, 104 + i * 44);
    });

    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, []);

  useEffect(() => {
    return () => {
      ideTexture?.dispose();
      projectsTexture?.dispose();
      expWallTexture?.dispose();
      skillsWallTexture?.dispose();
      document.body.style.cursor = "auto";
    };
  }, [ideTexture, projectsTexture, expWallTexture, skillsWallTexture]);

  const setHover = (target: string | null) => {
    setHoveredTarget(target);
    document.body.style.cursor = target ? "pointer" : "auto";
  };

  return (
    <group>
      {/* ==================== L-SHAPED DEVELOPER WORKSTATION (Back-Right Corner) ==================== */}
      <group position={[2.2, 0, -2.5]}>
        {/* Main Back-Wall Walnut Desk Slab */}
        <RoundedBox
          args={[3.15, 0.07, 1.02]}
          radius={0.025}
          position={[0.1, 0.76, -1.15]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color="#5C4033" roughness={0.48} metalness={0.06} />
        </RoundedBox>

        {/* Right-Wall L-Return Walnut Desk Slab */}
        <RoundedBox
          args={[0.96, 0.07, 2.35]}
          radius={0.025}
          position={[1.2, 0.76, 0.5]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color="#5C4033" roughness={0.48} metalness={0.06} />
        </RoundedBox>

        {/* Warm Amber Indirect LED Strip under L-Desk */}
        <mesh position={[0.1, 0.715, -1.6]}>
          <boxGeometry args={[2.9, 0.015, 0.015]} />
          <meshBasicMaterial color="#FDBA74" />
        </mesh>
        <mesh position={[1.62, 0.715, 0.4]}>
          <boxGeometry args={[0.015, 0.015, 2.1]} />
          <meshBasicMaterial color="#FDBA74" />
        </mesh>

        {/* Drawer Pedestals */}
        <RoundedBox args={[0.46, 0.73, 0.86]} radius={0.02} position={[-1.18, 0.365, -1.15]} castShadow receiveShadow>
          <meshStandardMaterial color="#3E2C27" roughness={0.55} />
        </RoundedBox>
        <RoundedBox args={[0.82, 0.73, 0.48]} radius={0.02} position={[1.2, 0.365, 1.4]} castShadow receiveShadow>
          <meshStandardMaterial color="#3E2C27" roughness={0.55} />
        </RoundedBox>

        {/* Desk Mat, Mechanical Keyboard & Mouse */}
        <RoundedBox args={[0.95, 0.008, 0.42]} radius={0.004} position={[-0.1, 0.8, -0.96]}>
          <meshStandardMaterial color="#231E38" roughness={0.85} />
        </RoundedBox>
        <group position={[-0.16, 0.815, -0.96]}>
          <RoundedBox args={[0.46, 0.025, 0.16]} radius={0.006} castShadow>
            <meshStandardMaterial color="#3B3354" metalness={0.4} roughness={0.35} />
          </RoundedBox>
          {[-0.04, 0, 0.04].map((zOff, r) => (
            <mesh key={r} position={[0, 0.016, zOff]}>
              <boxGeometry args={[0.41, 0.012, 0.028]} />
              <meshStandardMaterial color="#FAF3E8" roughness={0.45} />
            </mesh>
          ))}
        </group>
        <mesh position={[0.24, 0.815, -0.94]} castShadow>
          <capsuleGeometry args={[0.028, 0.04, 8, 12]} />
          <meshStandardMaterial color="#F0A6CA" roughness={0.4} />
        </mesh>

        {/* Cozy Ceramic Mug & Pink Studio Headphones */}
        <mesh position={[-0.82, 0.84, -0.92]} castShadow>
          <cylinderGeometry args={[0.042, 0.038, 0.095, 16]} />
          <meshStandardMaterial color="#FAF3E8" roughness={0.4} />
        </mesh>
        <mesh position={[-0.85, 0.86, -1.26]} rotation={[Math.PI / 2, 0, 0.25]}>
          <torusGeometry args={[0.08, 0.015, 10, 24, Math.PI]} />
          <meshStandardMaterial color="#F0A6CA" roughness={0.5} />
        </mesh>

        {/* Main Ultrawide Monitor (Click -> Projects) */}
        <group
          position={[-0.15, 1.18, -1.36]}
          onClick={(e) => {
            e.stopPropagation();
            onOpenProjects();
          }}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHover("projects");
          }}
          onPointerOut={(e) => {
            e.stopPropagation();
            setHover(null);
          }}
        >
          <mesh position={[0, -0.26, -0.06]}>
            <boxGeometry args={[0.08, 0.3, 0.05]} />
            <meshStandardMaterial color="#475569" metalness={0.7} roughness={0.3} />
          </mesh>
          <RoundedBox args={[1.18, 0.64, 0.04]} radius={0.015} castShadow>
            <meshStandardMaterial
              color="#14182B"
              emissive={hoveredTarget === "projects" ? "#FDBA74" : "#000000"}
              emissiveIntensity={0.25}
              metalness={0.5}
              roughness={0.3}
            />
          </RoundedBox>
          <mesh position={[0, 0, 0.023]}>
            <planeGeometry args={[1.1, 0.58]} />
            <meshBasicMaterial map={ideTexture ?? undefined} />
          </mesh>
          <pointLight position={[0, 0, 0.35]} intensity={0.7} distance={2.5} color="#FDBA74" />
        </group>

        {/* Secondary Angled Monitor (Click -> Projects) */}
        <group
          position={[0.74, 1.15, -1.16]}
          rotation={[0, -0.45, 0]}
          onClick={(e) => {
            e.stopPropagation();
            onOpenProjects();
          }}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHover("projects");
          }}
          onPointerOut={(e) => {
            e.stopPropagation();
            setHover(null);
          }}
        >
          <mesh position={[0, -0.24, -0.05]}>
            <boxGeometry args={[0.06, 0.28, 0.04]} />
            <meshStandardMaterial color="#475569" metalness={0.7} roughness={0.3} />
          </mesh>
          <RoundedBox args={[0.74, 0.54, 0.035]} radius={0.012} castShadow>
            <meshStandardMaterial
              color="#14182B"
              emissive={hoveredTarget === "projects" ? "#F0A6CA" : "#000000"}
              emissiveIntensity={0.28}
            />
          </RoundedBox>
          <mesh position={[0, 0, 0.02]}>
            <planeGeometry args={[0.68, 0.48]} />
            <meshBasicMaterial map={projectsTexture ?? undefined} />
          </mesh>
          {hoveredTarget === "projects" && (
            <Html position={[-0.35, 0.46, 0]} center distanceFactor={5}>
              <div className="pointer-events-none whitespace-nowrap rounded-full border border-[#FDBA74]/65 bg-[#0F1629]/95 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#FAF3E8]">
                Workstation · Selected Projects
              </div>
            </Html>
          )}
        </group>

        {/* Contact Comm Dock / Tablet on Right Return Wing (Click -> Contact) */}
        <group
          position={[1.15, 0.86, 0.65]}
          rotation={[0, -Math.PI / 2, 0]}
          onClick={(e) => {
            e.stopPropagation();
            onSelectPanel("contact");
          }}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHover("contact");
          }}
          onPointerOut={(e) => {
            e.stopPropagation();
            setHover(null);
          }}
        >
          <RoundedBox args={[0.56, 0.14, 0.24]} radius={0.02} castShadow>
            <meshStandardMaterial
              color="#3B3254"
              emissive={hoveredTarget === "contact" ? "#F0A6CA" : "#000000"}
              emissiveIntensity={0.3}
              roughness={0.5}
            />
          </RoundedBox>
          <mesh position={[0, 0.075, 0.02]}>
            <boxGeometry args={[0.38, 0.015, 0.12]} />
            <meshBasicMaterial color="#F0A6CA" />
          </mesh>
          {hoveredTarget === "contact" && (
            <Html position={[0, 0.3, 0]} center distanceFactor={5}>
              <div className="pointer-events-none whitespace-nowrap rounded-full border border-[#F0A6CA]/65 bg-[#0F1629]/95 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#FAF3E8]">
                Comm Dock · Contact
              </div>
            </Html>
          )}
        </group>

        {/* Ergonomic Desk Chair */}
        <group position={[-0.12, 0, -0.15]} rotation={[0, -0.35, 0]}>
          <mesh position={[0, 0.24, 0]} castShadow>
            <cylinderGeometry args={[0.032, 0.038, 0.42, 12]} />
            <meshStandardMaterial color="#334155" metalness={0.6} roughness={0.3} />
          </mesh>
          <mesh position={[0, 0.04, 0]}>
            <cylinderGeometry args={[0.3, 0.32, 0.035, 16]} />
            <meshStandardMaterial color="#1E293B" metalness={0.5} roughness={0.4} />
          </mesh>
          <RoundedBox args={[0.54, 0.08, 0.5]} radius={0.03} position={[0, 0.46, 0]} castShadow>
            <meshStandardMaterial color="#4A3D6B" roughness={0.78} />
          </RoundedBox>
          <RoundedBox args={[0.48, 0.62, 0.08]} radius={0.035} position={[0, 0.82, 0.23]} rotation={[0.08, 0, 0]} castShadow>
            <meshStandardMaterial color="#58497E" roughness={0.78} />
          </RoundedBox>
        </group>

        {/* Floating Shelf above Desk with Books & Succulent */}
        <group position={[-0.15, 1.95, -1.78]}>
          <RoundedBox args={[1.6, 0.05, 0.26]} radius={0.01} castShadow>
            <meshStandardMaterial color="#5C4033" roughness={0.5} />
          </RoundedBox>
          {[-0.55, -0.44, -0.33, 0.45].map((bx, i) => (
            <mesh key={i} position={[bx, 0.14, 0]} castShadow>
              <boxGeometry args={[0.08, 0.22 + (i % 2) * 0.04, 0.18]} />
              <meshStandardMaterial color={["#F0A6CA", "#B8A9E8", "#FDBA74", "#FAF3E8"][i]} roughness={0.75} />
            </mesh>
          ))}
        </group>
      </group>

      {/* ==================== BACK-WALL EXPERIENCE TIMELINE DISPLAY ==================== */}
      <group
        position={[0.45, 2.05, -4.38]}
        onClick={(e) => {
          e.stopPropagation();
          onSelectPanel("experience");
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHover("experience");
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          setHover(null);
        }}
      >
        <RoundedBox args={[1.38, 0.88, 0.045]} radius={0.015} castShadow>
          <meshStandardMaterial
            color="#4E362C"
            emissive={hoveredTarget === "experience" ? "#FDBA74" : "#000000"}
            emissiveIntensity={0.28}
          />
        </RoundedBox>
        <mesh position={[0, 0, 0.025]}>
          <planeGeometry args={[1.28, 0.78]} />
          <meshBasicMaterial map={expWallTexture ?? undefined} />
        </mesh>
        {hoveredTarget === "experience" && (
          <Html position={[0, 0.56, 0]} center distanceFactor={5}>
            <div className="pointer-events-none whitespace-nowrap rounded-full border border-[#FDBA74]/65 bg-[#0F1629]/95 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#FAF3E8]">
              Wall Display · Experience
            </div>
          </Html>
        )}
      </group>

      {/* ==================== RIGHT-WALL SKILLS MATRIX DISPLAY ==================== */}
      <group
        position={[4.38, 2.05, -0.65]}
        rotation={[0, -Math.PI / 2, 0]}
        onClick={(e) => {
          e.stopPropagation();
          onSelectPanel("skills");
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHover("skills");
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          setHover(null);
        }}
      >
        <RoundedBox args={[1.38, 0.88, 0.045]} radius={0.015} castShadow>
          <meshStandardMaterial
            color="#4E362C"
            emissive={hoveredTarget === "skills" ? "#B8A9E8" : "#000000"}
            emissiveIntensity={0.28}
          />
        </RoundedBox>
        <mesh position={[0, 0, 0.025]}>
          <planeGeometry args={[1.28, 0.78]} />
          <meshBasicMaterial map={skillsWallTexture ?? undefined} />
        </mesh>
        {hoveredTarget === "skills" && (
          <Html position={[0, 0.56, 0]} center distanceFactor={5}>
            <div className="pointer-events-none whitespace-nowrap rounded-full border border-[#B8A9E8]/65 bg-[#0F1629]/95 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#FAF3E8]">
              Tech Board · Skills
            </div>
          </Html>
        )}
      </group>
    </group>
  );
}
