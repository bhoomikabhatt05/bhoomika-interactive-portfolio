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

  // Main Monitor: Believable Xcode / SwiftUI IDE texture
  const ideTexture = useMemo(() => {
    if (typeof document === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = 768;
    canvas.height = 440;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    ctx.fillStyle = "#0F172A";
    ctx.fillRect(0, 0, 768, 440);

    // Top Xcode toolbar
    ctx.fillStyle = "#1E293B";
    ctx.fillRect(0, 0, 768, 36);
    ["#EF4444", "#F59E0B", "#10B981"].forEach((c, i) => {
      ctx.beginPath();
      ctx.arc(20 + i * 16, 18, 5, 0, Math.PI * 2);
      ctx.fillStyle = c;
      ctx.fill();
    });
    ctx.fillStyle = "#94A3B8";
    ctx.font = "13px monospace";
    ctx.fillText("PortfolioWorkspace.xcodeproj — SwiftUI", 82, 22);

    // Left sidebar file tree
    ctx.fillStyle = "#131C31";
    ctx.fillRect(0, 36, 165, 404);
    const files = ["B-EasyApp.swift", "SafeHerView.swift", "LumaCareVM.swift", "CoreMLModel.swift", "AboutView.swift"];
    files.forEach((f, i) => {
      ctx.fillStyle = i === 0 ? "#38BDF8" : "#64748B";
      ctx.font = "12px monospace";
      ctx.fillText(f, 16, 72 + i * 28);
    });

    // Code editor
    const codeLines = [
      { t: "import SwiftUI", c: "#F472B6" },
      { t: "import CoreML", c: "#F472B6" },
      { t: "", c: "#fff" },
      { t: "struct EngineerProfile: View {", c: "#38BDF8" },
      { t: '  let role = "iOS & Software Engineer"', c: "#A78BFA" },
      { t: '  let focus = ["SwiftUI", "UIKit", "DSA"]', c: "#34D399" },
      { t: "  var body: some View {", c: "#E2E8F0" },
      { t: "    VStack(alignment: .leading) {", c: "#94A3B8" },
      { t: '      Text("Bhoomika Bhatt")', c: "#FBBF24" },
      { t: "    }", c: "#94A3B8" },
      { t: "  }", c: "#E2E8F0" },
      { t: "}", c: "#38BDF8" },
    ];
    ctx.font = "13px monospace";
    codeLines.forEach((line, i) => {
      ctx.fillStyle = line.c;
      ctx.fillText(line.t, 185, 72 + i * 26);
    });

    // Right SwiftUI Live Preview card
    ctx.fillStyle = "#1E293B";
    ctx.fillRect(545, 56, 200, 360);
    ctx.strokeStyle = "rgba(56, 189, 248, 0.35)";
    ctx.strokeRect(545, 56, 200, 360);
    ctx.fillStyle = "#38BDF8";
    ctx.font = "bold 11px monospace";
    ctx.fillText("LIVE PREVIEW", 565, 84);
    ctx.fillStyle = "#F8FAFC";
    ctx.font = "bold 16px sans-serif";
    ctx.fillText("About Me", 565, 118);
    ctx.fillStyle = "#94A3B8";
    ctx.font = "12px sans-serif";
    ctx.fillText("Click main monitor", 565, 146);
    ctx.fillText("to open profile", 565, 164);

    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, []);

  // Secondary Monitor: Selected Projects Dashboard
  const projectsTexture = useMemo(() => {
    if (typeof document === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 380;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    ctx.fillStyle = "#0B1120";
    ctx.fillRect(0, 0, 512, 380);
    ctx.fillStyle = "#38BDF8";
    ctx.font = "bold 14px monospace";
    ctx.fillText("PROJECTS // SELECTED WORK", 26, 42);

    const cards = [
      { title: "01 · B-Easy", sub: "Voice & Text Retail iOS", col: "#38BDF8" },
      { title: "02 · SafeHer", sub: "Swift Student Challenge", col: "#F472B6" },
      { title: "03 · LumaCare", sub: "Wellbeing · SwiftUI", col: "#34D399" },
    ];
    cards.forEach((card, i) => {
      const y = 70 + i * 94;
      ctx.fillStyle = "#162036";
      ctx.fillRect(26, y, 460, 78);
      ctx.strokeStyle = card.col;
      ctx.lineWidth = 2;
      ctx.strokeRect(26, y, 460, 78);
      ctx.fillStyle = "#F8FAFC";
      ctx.font = "bold 18px sans-serif";
      ctx.fillText(card.title, 44, y + 34);
      ctx.fillStyle = "#94A3B8";
      ctx.font = "13px monospace";
      ctx.fillText(card.sub, 44, y + 58);
    });

    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, []);

  // Wall Telemetry Screen: Experience & Skills
  const wallScreenTexture = useMemo(() => {
    if (typeof document === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 320;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    ctx.fillStyle = "#0D1326";
    ctx.fillRect(0, 0, 512, 320);
    ctx.strokeStyle = "rgba(192, 132, 252, 0.45)";
    ctx.lineWidth = 3;
    ctx.strokeRect(10, 10, 492, 300);

    ctx.fillStyle = "#C084FC";
    ctx.font = "bold 14px monospace";
    ctx.fillText("EXPERIENCE & TECHNICAL STACK", 28, 46);

    const items = [
      "• Infosys Limited, Mysuru — iOS Intern",
      "• Apple & Infosys iOS Dev Centre",
      "• Swift · SwiftUI · UIKit · Core ML",
      "• DSA · OOP · APIs · Supabase · Git",
    ];
    ctx.fillStyle = "#E2E8F0";
    ctx.font = "15px monospace";
    items.forEach((item, i) => {
      ctx.fillText(item, 28, 98 + i * 44);
    });

    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, []);

  useEffect(() => {
    return () => {
      ideTexture?.dispose();
      projectsTexture?.dispose();
      wallScreenTexture?.dispose();
      document.body.style.cursor = "auto";
    };
  }, [ideTexture, projectsTexture, wallScreenTexture]);

  const setHover = (target: string | null) => {
    setHoveredTarget(target);
    document.body.style.cursor = target ? "pointer" : "auto";
  };

  return (
    <group>
      {/* ==================== DEVELOPER WORKSTATION (Right Side) ==================== */}
      <group position={[2.65, 0, -0.55]} rotation={[0, -Math.PI / 2, 0]}>
        {/* Warm Walnut Wood Desk Tabletop */}
        <RoundedBox
          args={[2.75, 0.07, 1.05]}
          radius={0.025}
          smoothness={3}
          position={[0, 0.76, 0]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color="#5C4033" roughness={0.48} metalness={0.08} />
        </RoundedBox>

        {/* Warm Amber Under-Desk Glow */}
        <mesh position={[0, 0.72, -0.45]}>
          <boxGeometry args={[2.5, 0.015, 0.015]} />
          <meshBasicMaterial color="#FDBA74" />
        </mesh>

        {/* Left & Right Drawer Pedestals */}
        <RoundedBox
          args={[0.48, 0.73, 0.88]}
          radius={0.02}
          position={[-1.08, 0.365, 0]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color="#3E2C27" roughness={0.55} metalness={0.08} />
        </RoundedBox>
        <RoundedBox
          args={[0.48, 0.73, 0.88]}
          radius={0.02}
          position={[1.08, 0.365, 0]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color="#3E2C27" roughness={0.55} metalness={0.08} />
        </RoundedBox>

        {/* Cozy Coffee Mug & Headphones on Desk */}
        <mesh position={[-0.78, 0.84, 0.18]} castShadow>
          <cylinderGeometry args={[0.042, 0.038, 0.095, 16]} />
          <meshStandardMaterial color="#FAF3E8" roughness={0.4} />
        </mesh>
        <mesh position={[-0.75, 0.86, -0.2]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.08, 0.015, 10, 24, Math.PI]} />
          <meshStandardMaterial color="#F0A6CA" roughness={0.5} />
        </mesh>

        {/* Desk Mat */}
        <RoundedBox args={[0.92, 0.008, 0.42]} radius={0.004} position={[-0.08, 0.8, 0.16]}>
          <meshStandardMaterial color="#111528" roughness={0.85} />
        </RoundedBox>

        {/* Mechanical Keyboard */}
        <group position={[-0.14, 0.815, 0.16]}>
          <RoundedBox args={[0.46, 0.025, 0.16]} radius={0.006} castShadow>
            <meshStandardMaterial color="#334155" metalness={0.5} roughness={0.3} />
          </RoundedBox>
          {[-0.04, 0, 0.04].map((zOff, r) => (
            <mesh key={r} position={[0, 0.016, zOff]}>
              <boxGeometry args={[0.41, 0.012, 0.028]} />
              <meshStandardMaterial color="#CBD5E1" roughness={0.45} />
            </mesh>
          ))}
        </group>

        {/* Ergonomic Mouse */}
        <mesh position={[0.24, 0.815, 0.18]} castShadow>
          <capsuleGeometry args={[0.028, 0.04, 8, 12]} />
          <meshStandardMaterial color="#475569" roughness={0.35} metalness={0.3} />
        </mesh>

        {/* Desktop PC Tower on Right */}
        <group position={[1.08, 1.06, -0.15]}>
          <RoundedBox args={[0.24, 0.52, 0.48]} radius={0.015} castShadow>
            <meshStandardMaterial color="#14182B" metalness={0.55} roughness={0.3} />
          </RoundedBox>
          {/* Tempered glass side accent */}
          <mesh position={[-0.122, 0, 0]}>
            <planeGeometry args={[0.4, 0.42]} />
            <meshBasicMaterial color="#38BDF8" transparent opacity={0.18} side={THREE.DoubleSide} />
          </mesh>
        </group>

        {/* Main Ultrawide Monitor (Click -> About Me) */}
        <group
          position={[-0.2, 1.18, -0.26]}
          onClick={(e) => {
            e.stopPropagation();
            onSelectPanel("about");
          }}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHover("about");
          }}
          onPointerOut={(e) => {
            e.stopPropagation();
            setHover(null);
          }}
        >
          {/* Monitor Stand */}
          <mesh position={[0, -0.26, -0.06]}>
            <boxGeometry args={[0.08, 0.3, 0.05]} />
            <meshStandardMaterial color="#475569" metalness={0.75} roughness={0.25} />
          </mesh>
          <RoundedBox args={[1.15, 0.64, 0.04]} radius={0.015} castShadow>
            <meshStandardMaterial
              color="#0F172A"
              emissive={hoveredTarget === "about" ? "#38BDF8" : "#000000"}
              emissiveIntensity={0.25}
              metalness={0.6}
              roughness={0.3}
            />
          </RoundedBox>
          <mesh position={[0, 0, 0.023]}>
            <planeGeometry args={[1.08, 0.58]} />
            {ideTexture ? (
              <meshBasicMaterial map={ideTexture} />
            ) : (
              <meshBasicMaterial color="#1E293B" />
            )}
          </mesh>
          {hoveredTarget === "about" && (
            <Html position={[0, 0.45, 0]} center distanceFactor={5}>
              <div className="pointer-events-none whitespace-nowrap rounded-full border border-[#38BDF8]/60 bg-[#0B1022]/95 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F1F5F9]">
                Workstation · About Me
              </div>
            </Html>
          )}
        </group>

        {/* Secondary Angled Monitor (Click -> Projects) */}
        <group
          position={[0.64, 1.16, -0.14]}
          rotation={[0, -0.42, 0]}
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
          <mesh position={[0, -0.25, -0.05]}>
            <boxGeometry args={[0.07, 0.28, 0.05]} />
            <meshStandardMaterial color="#475569" metalness={0.75} roughness={0.25} />
          </mesh>
          <RoundedBox args={[0.66, 0.52, 0.035]} radius={0.015} castShadow>
            <meshStandardMaterial
              color="#0F172A"
              emissive={hoveredTarget === "projects" ? "#F472B6" : "#000000"}
              emissiveIntensity={0.25}
              metalness={0.6}
              roughness={0.3}
            />
          </RoundedBox>
          <mesh position={[0, 0, 0.02]}>
            <planeGeometry args={[0.6, 0.46]} />
            {projectsTexture ? (
              <meshBasicMaterial map={projectsTexture} />
            ) : (
              <meshBasicMaterial color="#1E293B" />
            )}
          </mesh>
          {hoveredTarget === "projects" && (
            <Html position={[0, 0.4, 0]} center distanceFactor={5}>
              <div className="pointer-events-none whitespace-nowrap rounded-full border border-[#F472B6]/60 bg-[#0B1022]/95 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F1F5F9]">
                Projects · B-Easy · SafeHer · LumaCare
              </div>
            </Html>
          )}
        </group>

        {/* Wall-Mounted Telemetry Display above Desk (Click -> Experience) */}
        <group
          position={[-0.05, 1.98, -0.44]}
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
          <RoundedBox args={[1.08, 0.62, 0.04]} radius={0.015}>
            <meshStandardMaterial
              color="#111827"
              emissive={hoveredTarget === "experience" ? "#C084FC" : "#000000"}
              emissiveIntensity={0.25}
            />
          </RoundedBox>
          <mesh position={[0, 0, 0.023]}>
            <planeGeometry args={[1.0, 0.55]} />
            {wallScreenTexture ? (
              <meshBasicMaterial map={wallScreenTexture} />
            ) : (
              <meshBasicMaterial color="#1E1B4B" />
            )}
          </mesh>
          {hoveredTarget === "experience" && (
            <Html position={[0, 0.42, 0]} center distanceFactor={5}>
              <div className="pointer-events-none whitespace-nowrap rounded-full border border-[#C084FC]/60 bg-[#0B1022]/95 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F1F5F9]">
                Experience &amp; Skills
              </div>
            </Html>
          )}
        </group>

        {/* Detailed Ergonomic Office Chair */}
        <group position={[-0.12, 0, 0.72]} rotation={[0, 0.22, 0]}>
          {/* Seat Cushion */}
          <RoundedBox args={[0.52, 0.1, 0.48]} radius={0.04} position={[0, 0.48, 0]} castShadow>
            <meshStandardMaterial color="#1E293B" roughness={0.7} />
          </RoundedBox>
          {/* Contoured Backrest */}
          <RoundedBox
            args={[0.46, 0.68, 0.09]}
            radius={0.04}
            position={[0, 0.88, 0.22]}
            rotation={[0.14, 0, 0]}
            castShadow
          >
            <meshStandardMaterial color="#1E293B" roughness={0.7} />
          </RoundedBox>
          {/* Armrests */}
          {[-0.27, 0.27].map((x) => (
            <RoundedBox key={x} args={[0.05, 0.04, 0.28]} radius={0.01} position={[x, 0.66, 0.02]}>
              <meshStandardMaterial color="#334155" roughness={0.5} />
            </RoundedBox>
          ))}
          {/* Pneumatic Cylinder & 5-Star Base */}
          <mesh position={[0, 0.26, 0]}>
            <cylinderGeometry args={[0.035, 0.04, 0.36, 14]} />
            <meshStandardMaterial color="#64748B" metalness={0.85} roughness={0.2} />
          </mesh>
          {[0, 1, 2, 3, 4].map((i) => {
            const angle = (i * Math.PI * 2) / 5;
            return (
              <mesh
                key={i}
                position={[Math.cos(angle) * 0.15, 0.06, Math.sin(angle) * 0.15]}
                rotation={[0, -angle, 0]}
              >
                <boxGeometry args={[0.3, 0.03, 0.04]} />
                <meshStandardMaterial color="#475569" metalness={0.75} roughness={0.25} />
              </mesh>
            );
          })}
        </group>
      </group>
    </group>
  );
}
