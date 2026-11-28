"use client";

import { useEffect, useMemo, useState } from "react";
import { Html, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { PanelType } from "./types";

interface WorkstationProps {
  onSelectPanel: (panel: Exclude<PanelType, null>) => void;
  onOpenProjects: () => void;
}

function createMugGeometry(): THREE.LatheGeometry {
  const pts = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.036, 0.0),
    new THREE.Vector2(0.041, 0.045),
    new THREE.Vector2(0.042, 0.095),
    new THREE.Vector2(0.036, 0.095),
    new THREE.Vector2(0.035, 0.012),
    new THREE.Vector2(0.0, 0.012),
  ];
  return new THREE.LatheGeometry(pts, 24);
}

export default function Workstation({
  onSelectPanel,
  onOpenProjects,
}: WorkstationProps) {
  const [hoveredTarget, setHoveredTarget] = useState<string | null>(null);

  const mugGeo = useMemo(() => createMugGeometry(), []);
  const mugHandleGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.038, 0.075, 0),
      new THREE.Vector3(0.064, 0.072, 0),
      new THREE.Vector3(0.064, 0.028, 0),
      new THREE.Vector3(0.038, 0.025, 0),
    ]);
    return new THREE.TubeGeometry(curve, 16, 0.005, 8, false);
  }, []);

  const headphoneBandGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.072, 0.03, 0),
      new THREE.Vector3(-0.065, 0.13, 0),
      new THREE.Vector3(0, 0.165, 0),
      new THREE.Vector3(0.065, 0.13, 0),
      new THREE.Vector3(0.072, 0.03, 0),
    ]);
    return new THREE.TubeGeometry(curve, 20, 0.009, 10, false);
  }, []);

  // Main Monitor: Crisp Apple-inspired Xcode SwiftUI IDE + iOS Preview
  const ideTexture = useMemo(() => {
    if (typeof document === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = 960;
    canvas.height = 540;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    ctx.fillStyle = "#141824";
    ctx.fillRect(0, 0, 960, 540);

    // Window Chrome
    ctx.fillStyle = "#1E2333";
    ctx.fillRect(0, 0, 960, 40);
    ["#FF5F56", "#FFBD2E", "#27C93F"].forEach((c, i) => {
      ctx.beginPath();
      ctx.arc(24 + i * 20, 20, 6, 0, Math.PI * 2);
      ctx.fillStyle = c;
      ctx.fill();
    });
    ctx.fillStyle = "#C8BED8";
    ctx.font = "14px monospace";
    ctx.fillText("PortfolioWorkspace.xcodeproj — SwiftUI", 104, 25);

    // Sidebar
    ctx.fillStyle = "#181C2A";
    ctx.fillRect(0, 40, 205, 500);
    const files = [
      "B-EasyApp.swift",
      "SafeHerView.swift",
      "LumaCareVM.swift",
      "CoreMLModel.swift",
      "DesignTokens.swift",
    ];
    files.forEach((f, i) => {
      ctx.fillStyle = i === 0 ? "#FDBA74" : "#8F96AB";
      ctx.font = "13px monospace";
      ctx.fillText(f, 20, 84 + i * 32);
    });

    // Code
    const codeLines = [
      { t: "import SwiftUI", c: "#F0A6CA" },
      { t: "import CoreML", c: "#F0A6CA" },
      { t: "", c: "#fff" },
      { t: "struct SelectedWork: View {", c: "#FDBA74" },
      { t: '  let featured = ["B-Easy", "SafeHer", "LumaCare"]', c: "#B8A9E8" },
      { t: '  let role = "iOS & Software Engineer"', c: "#FAF3E8" },
      { t: "  var body: some View {", c: "#FAF3E8" },
      { t: "    VStack(alignment: .leading, spacing: 12) {", c: "#C8BED8" },
      { t: '      Text("Click monitor to explore Projects")', c: "#FDBA74" },
      { t: "    }", c: "#C8BED8" },
      { t: "  }", c: "#FAF3E8" },
      { t: "}", c: "#FDBA74" },
    ];
    ctx.font = "14px monospace";
    codeLines.forEach((line, i) => {
      ctx.fillStyle = line.c;
      ctx.fillText(line.t, 232, 84 + i * 30);
    });

    // iOS Simulator Preview Card
    ctx.fillStyle = "#1C2233";
    ctx.fillRect(685, 68, 244, 438);
    ctx.strokeStyle = "rgba(253, 186, 116, 0.35)";
    ctx.lineWidth = 2;
    ctx.strokeRect(685, 68, 244, 438);
    ctx.fillStyle = "#FDBA74";
    ctx.font = "bold 12px monospace";
    ctx.fillText("iOS LIVE PREVIEW", 708, 102);
    ctx.fillStyle = "#FAF3E8";
    ctx.font = "bold 20px sans-serif";
    ctx.fillText("B-Easy", 708, 142);
    ctx.fillStyle = "#C8BED8";
    ctx.font = "13px sans-serif";
    ctx.fillText("Voice & Text Retail iOS", 708, 168);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }, []);

  // Secondary Monitor: Clean Project Cards
  const projectsTexture = useMemo(() => {
    if (typeof document === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = 560;
    canvas.height = 420;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    ctx.fillStyle = "#141824";
    ctx.fillRect(0, 0, 560, 420);
    ctx.fillStyle = "#FDBA74";
    ctx.font = "bold 14px monospace";
    ctx.fillText("SELECTED WORK // 01 – 03", 28, 44);

    const cards = [
      { title: "01 · B-Easy", sub: "Voice & Text Retail iOS", col: "#FDBA74" },
      { title: "02 · SafeHer", sub: "Apple Swift Student Challenge", col: "#F0A6CA" },
      { title: "03 · LumaCare", sub: "Personal Wellbeing · SwiftUI", col: "#B8A9E8" },
    ];
    cards.forEach((card, i) => {
      const y = 74 + i * 106;
      ctx.fillStyle = "#1C2233";
      ctx.fillRect(28, y, 504, 88);
      ctx.strokeStyle = card.col;
      ctx.lineWidth = 2;
      ctx.strokeRect(28, y, 504, 88);
      ctx.fillStyle = "#FAF3E8";
      ctx.font = "bold 19px sans-serif";
      ctx.fillText(card.title, 48, y + 38);
      ctx.fillStyle = "#C8BED8";
      ctx.font = "13px monospace";
      ctx.fillText(card.sub, 48, y + 64);
    });

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }, []);

  // Back-Wall Experience Gallery Frame
  const expWallTexture = useMemo(() => {
    if (typeof document === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = 560;
    canvas.height = 360;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    ctx.fillStyle = "#EAE0D2";
    ctx.fillRect(0, 0, 560, 360);
    ctx.fillStyle = "#181C2E";
    ctx.fillRect(22, 22, 516, 316);

    ctx.fillStyle = "#FDBA74";
    ctx.font = "bold 15px monospace";
    ctx.fillText("EXPERIENCE TIMELINE", 44, 62);

    const items = [
      "• Infosys Limited, Mysuru",
      "  iOS Developer Intern · Jun 2026 – Present",
      "• Apple & Infosys Dev Centre",
      "  iOS Development Program · Aug 2025 – Present",
    ];
    ctx.font = "15px sans-serif";
    items.forEach((item, i) => {
      ctx.fillStyle = i % 2 === 0 ? "#FAF3E8" : "#C8BED8";
      ctx.fillText(item, 44, 118 + i * 48);
    });

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }, []);

  // Right-Wall Technical Skills Board
  const skillsWallTexture = useMemo(() => {
    if (typeof document === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = 560;
    canvas.height = 360;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    ctx.fillStyle = "#EAE0D2";
    ctx.fillRect(0, 0, 560, 360);
    ctx.fillStyle = "#181C2E";
    ctx.fillRect(22, 22, 516, 316);

    ctx.fillStyle = "#B8A9E8";
    ctx.font = "bold 15px monospace";
    ctx.fillText("TECHNICAL SKILLS MATRIX", 44, 62);

    const items = [
      "• Swift · SwiftUI · UIKit · Core ML",
      "• C++ · Python · TypeScript · SQL",
      "• DSA · OOP · Software Engineering",
      "• REST APIs · Supabase · Git · Xcode",
    ];
    ctx.fillStyle = "#FAF3E8";
    ctx.font = "15px monospace";
    items.forEach((item, i) => {
      ctx.fillText(item, 44, 120 + i * 48);
    });

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }, []);

  useEffect(() => {
    return () => {
      mugGeo.dispose();
      mugHandleGeo.dispose();
      headphoneBandGeo.dispose();
      ideTexture?.dispose();
      projectsTexture?.dispose();
      expWallTexture?.dispose();
      skillsWallTexture?.dispose();
      document.body.style.cursor = "auto";
    };
  }, [
    mugGeo,
    mugHandleGeo,
    headphoneBandGeo,
    ideTexture,
    projectsTexture,
    expWallTexture,
    skillsWallTexture,
  ]);

  const setHover = (target: string | null) => {
    setHoveredTarget(target);
    document.body.style.cursor = target ? "pointer" : "auto";
  };

  return (
    <group>
      {/* ==================== L-SHAPED WALNUT DEVELOPER WORKSTATION ==================== */}
      <group position={[2.2, 0, -2.5]}>
        {/* Main Back-Wall Walnut Tabletop */}
        <RoundedBox
          args={[3.15, 0.06, 1.0]}
          radius={0.018}
          position={[0.1, 0.76, -1.15]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color="#4E3429" roughness={0.44} metalness={0.06} />
        </RoundedBox>

        {/* Right-Wall L-Return Walnut Tabletop */}
        <RoundedBox
          args={[0.96, 0.06, 2.35]}
          radius={0.018}
          position={[1.2, 0.76, 0.5]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color="#4E3429" roughness={0.44} metalness={0.06} />
        </RoundedBox>

        {/* Tapered Steel & Walnut Desk Legs + Drawer Pedestal */}
        <RoundedBox args={[0.46, 0.73, 0.86]} radius={0.02} position={[-1.18, 0.365, -1.15]} castShadow receiveShadow>
          <meshStandardMaterial color="#3B2720" roughness={0.55} />
        </RoundedBox>
        {[0.58, 0.38, 0.18].map((dy, i) => (
          <mesh key={i} position={[-1.18, dy, -0.715]}>
            <boxGeometry args={[0.16, 0.014, 0.015]} />
            <meshStandardMaterial color="#C89F65" metalness={0.7} roughness={0.3} />
          </mesh>
        ))}
        <RoundedBox args={[0.82, 0.73, 0.48]} radius={0.02} position={[1.2, 0.365, 1.4]} castShadow receiveShadow>
          <meshStandardMaterial color="#3B2720" roughness={0.55} />
        </RoundedBox>

        {/* Stitched Leather Desk Mat */}
        <RoundedBox args={[0.96, 0.007, 0.44]} radius={0.004} position={[-0.1, 0.795, -0.96]}>
          <meshStandardMaterial color="#231D2B" roughness={0.78} />
        </RoundedBox>

        {/* Mechanical Keyboard */}
        <group position={[-0.16, 0.81, -0.96]}>
          <RoundedBox args={[0.45, 0.024, 0.155]} radius={0.006} castShadow>
            <meshStandardMaterial color="#2B273A" metalness={0.45} roughness={0.35} />
          </RoundedBox>
          {[-0.04, 0, 0.04].map((zOff, r) => (
            <mesh key={r} position={[0, 0.015, zOff]}>
              <boxGeometry args={[0.4, 0.011, 0.026]} />
              <meshStandardMaterial color="#EAE0D2" roughness={0.5} />
            </mesh>
          ))}
        </group>

        {/* Ergonomic Mouse */}
        <mesh position={[0.24, 0.81, -0.94]} castShadow>
          <capsuleGeometry args={[0.025, 0.036, 8, 12]} />
          <meshStandardMaterial color="#D8CFC4" roughness={0.38} />
        </mesh>

        {/* Ceramic Coffee Mug with Handle */}
        <group position={[-0.82, 0.79, -0.92]}>
          <mesh geometry={mugGeo} castShadow>
            <meshStandardMaterial color="#EAE0D2" roughness={0.35} />
          </mesh>
          <mesh geometry={mugHandleGeo}>
            <meshStandardMaterial color="#EAE0D2" roughness={0.35} />
          </mesh>
          <mesh position={[0, 0.08, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[0.034, 16]} />
            <meshStandardMaterial color="#3B2218" roughness={0.2} />
          </mesh>
        </group>

        {/* Studio Headphones on Stand */}
        <group position={[-0.85, 0.79, -1.26]} rotation={[0, 0.35, 0]}>
          <mesh position={[0, 0.08, 0]} castShadow>
            <cylinderGeometry args={[0.008, 0.01, 0.16, 10]} />
            <meshStandardMaterial color="#3B2720" roughness={0.5} />
          </mesh>
          <group position={[0, 0.04, 0]}>
            <mesh geometry={headphoneBandGeo}>
              <meshStandardMaterial color="#2A2438" roughness={0.45} />
            </mesh>
            {[-0.072, 0.072].map((x) => (
              <mesh key={x} position={[x, 0.025, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
                <cylinderGeometry args={[0.036, 0.036, 0.024, 18]} />
                <meshStandardMaterial color="#8B4A5E" roughness={0.6} />
              </mesh>
            ))}
          </group>
        </group>

        {/* Main Studio Display Monitor (Click -> Projects) */}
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
          {/* Aluminum Stand */}
          <mesh position={[0, -0.27, -0.05]}>
            <boxGeometry args={[0.1, 0.32, 0.03]} />
            <meshStandardMaterial color="#94A3B8" metalness={0.78} roughness={0.25} />
          </mesh>
          <mesh position={[0, -0.41, 0.01]}>
            <boxGeometry args={[0.26, 0.014, 0.16]} />
            <meshStandardMaterial color="#94A3B8" metalness={0.78} roughness={0.25} />
          </mesh>
          <RoundedBox args={[1.18, 0.65, 0.032]} radius={0.012} castShadow>
            <meshStandardMaterial
              color="#1A1E2B"
              emissive={hoveredTarget === "projects" ? "#FDBA74" : "#000000"}
              emissiveIntensity={0.25}
              metalness={0.55}
              roughness={0.28}
            />
          </RoundedBox>
          <mesh position={[0, 0, 0.018]}>
            <planeGeometry args={[1.12, 0.59]} />
            <meshBasicMaterial map={ideTexture ?? undefined} />
          </mesh>
          <pointLight position={[0, 0, 0.42]} intensity={0.75} distance={2.6} color="#FDE2C4" />
        </group>

        {/* Secondary Angled Monitor (Click -> Projects) */}
        <group
          position={[0.74, 1.15, -1.16]}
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
          <mesh position={[0, -0.25, -0.04]}>
            <boxGeometry args={[0.08, 0.28, 0.025]} />
            <meshStandardMaterial color="#94A3B8" metalness={0.78} roughness={0.25} />
          </mesh>
          <RoundedBox args={[0.74, 0.54, 0.03]} radius={0.01} castShadow>
            <meshStandardMaterial
              color="#1A1E2B"
              emissive={hoveredTarget === "projects" ? "#F0A6CA" : "#000000"}
              emissiveIntensity={0.25}
              metalness={0.5}
              roughness={0.3}
            />
          </RoundedBox>
          <mesh position={[0, 0, 0.017]}>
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

        {/* Desk Comm Console (Click -> Contact) */}
        <group
          position={[1.15, 0.84, 0.65]}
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
          <RoundedBox args={[0.52, 0.11, 0.22]} radius={0.018} castShadow>
            <meshStandardMaterial
              color="#3B324A"
              emissive={hoveredTarget === "contact" ? "#F0A6CA" : "#000000"}
              emissiveIntensity={0.28}
              roughness={0.45}
            />
          </RoundedBox>
          <mesh position={[0, 0.06, 0.02]}>
            <boxGeometry args={[0.36, 0.012, 0.11]} />
            <meshBasicMaterial color="#F0A6CA" />
          </mesh>
          {hoveredTarget === "contact" && (
            <Html position={[0, 0.28, 0]} center distanceFactor={5}>
              <div className="pointer-events-none whitespace-nowrap rounded-full border border-[#F0A6CA]/65 bg-[#0F1629]/95 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#FAF3E8]">
                Comm Console · Contact
              </div>
            </Html>
          )}
        </group>

        {/* Contoured Ergonomic Office Chair */}
        <group position={[-0.12, 0, -0.15]} rotation={[0, -0.35, 0]}>
          <mesh position={[0, 0.24, 0]} castShadow>
            <cylinderGeometry args={[0.028, 0.034, 0.42, 14]} />
            <meshStandardMaterial color="#64748B" metalness={0.75} roughness={0.25} />
          </mesh>
          {[0, 1, 2, 3, 4].map((i) => {
            const ang = (i / 5) * Math.PI * 2;
            return (
              <mesh
                key={i}
                position={[Math.cos(ang) * 0.14, 0.04, Math.sin(ang) * 0.14]}
                rotation={[0, -ang, 0]}
              >
                <boxGeometry args={[0.28, 0.025, 0.032]} />
                <meshStandardMaterial color="#475569" metalness={0.7} roughness={0.3} />
              </mesh>
            );
          })}
          <RoundedBox args={[0.52, 0.075, 0.48]} radius={0.035} position={[0, 0.46, 0]} castShadow>
            <meshPhysicalMaterial color="#3B314E" roughness={0.82} sheen={0.25} />
          </RoundedBox>
          <RoundedBox args={[0.46, 0.6, 0.07]} radius={0.035} position={[0, 0.8, 0.22]} rotation={[0.08, 0, 0]} castShadow>
            <meshPhysicalMaterial color="#473B5E" roughness={0.82} sheen={0.25} />
          </RoundedBox>
        </group>

        {/* Floating Walnut Shelf above Desk */}
        <group position={[-0.15, 1.95, -1.78]}>
          <RoundedBox args={[1.6, 0.045, 0.24]} radius={0.008} castShadow>
            <meshStandardMaterial color="#4E3429" roughness={0.48} />
          </RoundedBox>
          {[
            { x: -0.58, w: 0.04, h: 0.24, c: "#8B4A5E" },
            { x: -0.51, w: 0.035, h: 0.21, c: "#EAE0D2" },
            { x: -0.44, w: 0.045, h: 0.25, c: "#262D47" },
            { x: -0.36, w: 0.035, h: 0.22, c: "#C99A6B" },
          ].map((b, i) => (
            <mesh key={i} position={[b.x, b.h / 2 + 0.02, 0]} castShadow>
              <boxGeometry args={[b.w, b.h, 0.17]} />
              <meshStandardMaterial color={b.c} roughness={0.75} />
            </mesh>
          ))}
        </group>
      </group>

      {/* ==================== BACK-WALL EXPERIENCE GALLERY FRAME ==================== */}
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
        <RoundedBox args={[1.42, 0.92, 0.04]} radius={0.01} castShadow>
          <meshStandardMaterial
            color="#4A3228"
            emissive={hoveredTarget === "experience" ? "#FDBA74" : "#000000"}
            emissiveIntensity={0.25}
          />
        </RoundedBox>
        <mesh position={[0, 0, 0.023]}>
          <planeGeometry args={[1.32, 0.82]} />
          <meshBasicMaterial map={expWallTexture ?? undefined} />
        </mesh>
        {/* Brass Gallery Picture Light */}
        <mesh position={[0, 0.54, 0.14]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.015, 0.015, 0.56, 12]} />
          <meshStandardMaterial color="#C89F65" metalness={0.7} roughness={0.3} />
        </mesh>
        {hoveredTarget === "experience" && (
          <Html position={[0, 0.65, 0]} center distanceFactor={5}>
            <div className="pointer-events-none whitespace-nowrap rounded-full border border-[#FDBA74]/65 bg-[#0F1629]/95 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#FAF3E8]">
              Gallery · Experience
            </div>
          </Html>
        )}
      </group>

      {/* ==================== RIGHT-WALL SKILLS MATRIX BOARD ==================== */}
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
        <RoundedBox args={[1.42, 0.92, 0.04]} radius={0.01} castShadow>
          <meshStandardMaterial
            color="#4A3228"
            emissive={hoveredTarget === "skills" ? "#B8A9E8" : "#000000"}
            emissiveIntensity={0.25}
          />
        </RoundedBox>
        <mesh position={[0, 0, 0.023]}>
          <planeGeometry args={[1.32, 0.82]} />
          <meshBasicMaterial map={skillsWallTexture ?? undefined} />
        </mesh>
        {hoveredTarget === "skills" && (
          <Html position={[0, 0.62, 0]} center distanceFactor={5}>
            <div className="pointer-events-none whitespace-nowrap rounded-full border border-[#B8A9E8]/65 bg-[#0F1629]/95 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#FAF3E8]">
              Tech Board · Skills
            </div>
          </Html>
        )}
      </group>
    </group>
  );
}
