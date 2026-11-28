"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { PanelType } from "./types";
import { createCorkboardTexture } from "./roomMaterials";

interface WorkstationProps {
  onSelectPanel: (panel: Exclude<PanelType, null>) => void;
  onOpenProjects: () => void;
  reducedMotion?: boolean;
}

function createMugGeometry(): THREE.LatheGeometry {
  const pts = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.032, 0.0),
    new THREE.Vector2(0.037, 0.04),
    new THREE.Vector2(0.038, 0.085),
    new THREE.Vector2(0.032, 0.085),
    new THREE.Vector2(0.031, 0.01),
    new THREE.Vector2(0.0, 0.01),
  ];
  return new THREE.LatheGeometry(pts, 20);
}

export default function Workstation({
  onSelectPanel,
  onOpenProjects,
  reducedMotion = false,
}: WorkstationProps) {
  const [hoveredTarget, setHoveredTarget] = useState<string | null>(null);
  const steamRefs = useRef<(THREE.Mesh | null)[]>([]);
  const cursorRef = useRef<THREE.Mesh>(null);

  const mugGeo = useMemo(() => createMugGeometry(), []);
  const corkTex = useMemo(() => createCorkboardTexture(), []);
  const mugHandleGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.034, 0.068, 0),
      new THREE.Vector3(0.056, 0.065, 0),
      new THREE.Vector3(0.056, 0.025, 0),
      new THREE.Vector3(0.034, 0.022, 0),
    ]);
    return new THREE.TubeGeometry(curve, 14, 0.0045, 8, false);
  }, []);

  // Studio Display: Xcode SwiftUI + iOS Preview
  const ideTexture = useMemo(() => {
    if (typeof document === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = 960;
    canvas.height = 540;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    ctx.fillStyle = "#161B28";
    ctx.fillRect(0, 0, 960, 540);
    ctx.fillStyle = "#22293D";
    ctx.fillRect(0, 0, 960, 40);
    ["#FF5F56", "#FFBD2E", "#27C93F"].forEach((c, i) => {
      ctx.beginPath();
      ctx.arc(24 + i * 20, 20, 6, 0, Math.PI * 2);
      ctx.fillStyle = c;
      ctx.fill();
    });
    ctx.fillStyle = "#D4C8E8";
    ctx.font = "14px monospace";
    ctx.fillText("PortfolioWorkspace.xcodeproj — SwiftUI", 104, 25);

    const codeLines = [
      { t: "import SwiftUI", c: "#F0A6CA" },
      { t: "import CoreML", c: "#F0A6CA" },
      { t: "", c: "#fff" },
      { t: "struct SelectedWork: View {", c: "#FDBA74" },
      { t: '  let featured = ["B-Easy", "SafeHer", "LumaCare"]', c: "#B8A9E8" },
      { t: '  let role = "iOS & Software Engineer"', c: "#FAF3E8" },
      { t: "  var body: some View {", c: "#FAF3E8" },
      { t: '    ProjectShowcaseGrid(items: featured)', c: "#C8BED8" },
      { t: "  }", c: "#FAF3E8" },
      { t: "}", c: "#FDBA74" },
    ];
    ctx.font = "15px monospace";
    codeLines.forEach((line, i) => {
      ctx.fillStyle = line.c;
      ctx.fillText(line.t, 44, 96 + i * 34);
    });

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }, []);

  // MacBook Screen: Selected Projects Cards
  const macbookTexture = useMemo(() => {
    if (typeof document === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = 560;
    canvas.height = 380;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    ctx.fillStyle = "#161B28";
    ctx.fillRect(0, 0, 560, 380);
    ctx.fillStyle = "#FDBA74";
    ctx.font = "bold 15px monospace";
    ctx.fillText("SELECTED WORK // B-EASY · SAFEHER · LUMACARE", 28, 44);

    const cards = [
      { title: "01 · B-Easy", sub: "Voice & Text Retail iOS", col: "#FDBA74" },
      { title: "02 · SafeHer", sub: "Apple Swift Student Challenge", col: "#F0A6CA" },
      { title: "03 · LumaCare", sub: "Personal Wellbeing · SwiftUI", col: "#B8A9E8" },
    ];
    cards.forEach((card, i) => {
      const y = 72 + i * 96;
      ctx.fillStyle = "#20273B";
      ctx.fillRect(28, y, 504, 80);
      ctx.strokeStyle = card.col;
      ctx.lineWidth = 2;
      ctx.strokeRect(28, y, 504, 80);
      ctx.fillStyle = "#FAF3E8";
      ctx.font = "bold 19px sans-serif";
      ctx.fillText(card.title, 48, y + 34);
      ctx.fillStyle = "#C8BED8";
      ctx.font = "13px monospace";
      ctx.fillText(card.sub, 48, y + 58);
    });

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }, []);

  const expWallTexture = useMemo(() => {
    if (typeof document === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = 560;
    canvas.height = 360;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    ctx.fillStyle = "#EDE2D3";
    ctx.fillRect(0, 0, 560, 360);
    ctx.fillStyle = "#1E2236";
    ctx.fillRect(20, 20, 520, 320);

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

  const skillsWallTexture = useMemo(() => {
    if (typeof document === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = 560;
    canvas.height = 360;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    ctx.fillStyle = "#EDE2D3";
    ctx.fillRect(0, 0, 560, 360);
    ctx.fillStyle = "#1E2236";
    ctx.fillRect(20, 20, 520, 320);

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
      corkTex?.dispose();
      ideTexture?.dispose();
      macbookTexture?.dispose();
      expWallTexture?.dispose();
      skillsWallTexture?.dispose();
      document.body.style.cursor = "auto";
    };
  }, [
    mugGeo,
    mugHandleGeo,
    corkTex,
    ideTexture,
    macbookTexture,
    expWallTexture,
    skillsWallTexture,
  ]);

  const setHover = (target: string | null) => {
    setHoveredTarget(target);
    document.body.style.cursor = target ? "pointer" : "auto";
  };

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.getElapsedTime();
    steamRefs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const cycle = (t * 0.35 + i * 0.33) % 1;
      mesh.position.y = 0.095 + cycle * 0.16;
      mesh.position.x = Math.sin(t * 2.2 + i * 2.0) * 0.012;
      const s = 0.65 + cycle * 0.9;
      mesh.scale.setScalar(s);
      const mat = mesh.material as THREE.MeshBasicMaterial;
      mat.opacity = Math.sin(cycle * Math.PI) * 0.28;
    });
    if (cursorRef.current) {
      cursorRef.current.visible = Math.floor(t * 2.0) % 2 === 0;
    }
  });

  return (
    <group>
      {/* ==================== HONEY OAK STUDY DESK (Back-Right) ==================== */}
      <group position={[1.75, 0, -2.35]}>
        <RoundedBox args={[2.35, 0.055, 0.88]} radius={0.015} position={[0, 0.74, 0]} castShadow receiveShadow>
          <meshStandardMaterial color="#78523A" roughness={0.48} />
        </RoundedBox>
        {/* Drawer Pedestal & Tapered Legs */}
        <RoundedBox args={[0.42, 0.71, 0.78]} radius={0.018} position={[-0.9, 0.355, 0]} castShadow receiveShadow>
          <meshStandardMaterial color="#5C3D2B" roughness={0.55} />
        </RoundedBox>
        <RoundedBox args={[0.42, 0.71, 0.78]} radius={0.018} position={[0.9, 0.355, 0]} castShadow receiveShadow>
          <meshStandardMaterial color="#5C3D2B" roughness={0.55} />
        </RoundedBox>

        {/* Stitched Desk Mat, Keyboard & Mouse */}
        <RoundedBox args={[0.82, 0.006, 0.38]} radius={0.004} position={[0.25, 0.77, 0.14]}>
          <meshStandardMaterial color="#2A2438" roughness={0.8} />
        </RoundedBox>
        <RoundedBox args={[0.38, 0.02, 0.13]} radius={0.005} position={[0.2, 0.782, 0.14]} castShadow>
          <meshStandardMaterial color="#EDE2D3" roughness={0.5} />
        </RoundedBox>
        <mesh position={[0.52, 0.782, 0.15]} castShadow>
          <capsuleGeometry args={[0.022, 0.032, 8, 12]} />
          <meshStandardMaterial color="#EDE2D3" roughness={0.4} />
        </mesh>

        {/* Ceramic Coffee Mug with Rising Steam */}
        <group position={[0.75, 0.768, 0.18]}>
          <mesh geometry={mugGeo} castShadow>
            <meshStandardMaterial color="#EDE2D3" roughness={0.38} />
          </mesh>
          <mesh geometry={mugHandleGeo}>
            <meshStandardMaterial color="#EDE2D3" roughness={0.38} />
          </mesh>
          {[0, 1, 2].map((i) => (
            <mesh
              key={i}
              ref={(el) => {
                steamRefs.current[i] = el;
              }}
              position={[0, 0.11 + i * 0.04, 0]}
            >
              <sphereGeometry args={[0.016, 8, 8]} />
              <meshBasicMaterial color="#FAF3E8" transparent opacity={0.22} depthWrite={false} />
            </mesh>
          ))}
        </group>

        {/* Open MacBook Pro on Left Side of Desk (Click -> Projects) */}
        <group
          position={[-0.48, 0.77, 0.08]}
          rotation={[0, 0.35, 0]}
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
          {/* Silver Aluminum Base */}
          <RoundedBox args={[0.44, 0.014, 0.3]} radius={0.005} position={[0, 0.007, 0]} castShadow>
            <meshStandardMaterial color="#C8CFD8" metalness={0.75} roughness={0.25} />
          </RoundedBox>
          {/* Keyboard deck */}
          <mesh position={[0, 0.015, 0.02]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[0.34, 0.12]} />
            <meshStandardMaterial color="#222633" roughness={0.6} />
          </mesh>
          {/* Tilted MacBook Display */}
          <group position={[0, 0.15, -0.15]} rotation={[-0.22, 0, 0]}>
            <RoundedBox args={[0.44, 0.29, 0.01]} radius={0.004} castShadow>
              <meshStandardMaterial
                color="#B8C0CC"
                emissive={hoveredTarget === "projects" ? "#F0A6CA" : "#000000"}
                emissiveIntensity={0.25}
                metalness={0.7}
                roughness={0.25}
              />
            </RoundedBox>
            <mesh position={[0, 0, 0.006]}>
              <planeGeometry args={[0.41, 0.26]} />
              <meshBasicMaterial map={macbookTexture ?? undefined} />
            </mesh>
          </group>
        </group>

        {/* External Studio Display Monitor (Click -> Projects) */}
        <group
          position={[0.25, 1.12, -0.22]}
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
          <mesh position={[0, -0.23, -0.04]}>
            <boxGeometry args={[0.08, 0.28, 0.025]} />
            <meshStandardMaterial color="#94A3B8" metalness={0.75} roughness={0.25} />
          </mesh>
          <RoundedBox args={[0.98, 0.56, 0.028]} radius={0.01} castShadow>
            <meshStandardMaterial
              color="#1E2230"
              emissive={hoveredTarget === "projects" ? "#FDBA74" : "#000000"}
              emissiveIntensity={0.25}
              metalness={0.5}
              roughness={0.3}
            />
          </RoundedBox>
          <mesh position={[0, 0, 0.016]}>
            <planeGeometry args={[0.92, 0.5]} />
            <meshBasicMaterial map={ideTexture ?? undefined} />
          </mesh>
          {/* Live Blinking Code Cursor on Studio Display */}
          <mesh ref={cursorRef} position={[0.02, -0.055, 0.018]}>
            <planeGeometry args={[0.008, 0.022]} />
            <meshBasicMaterial color="#FDBA74" />
          </mesh>
          <pointLight position={[0, 0, 0.35]} intensity={0.65} distance={2.4} color="#FFE5C4" />
          {hoveredTarget === "projects" && (
            <Html position={[-0.2, 0.42, 0]} center distanceFactor={5}>
              <div className="pointer-events-none whitespace-nowrap rounded-full border border-[#FDBA74]/65 bg-[#0F1629]/95 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#FAF3E8]">
                Workstation · Selected Projects
              </div>
            </Html>
          )}
        </group>

        {/* Swivel Study Chair */}
        <group position={[0.15, 0, 0.65]} rotation={[0, -0.28, 0]}>
          <mesh position={[0, 0.22, 0]} castShadow>
            <cylinderGeometry args={[0.025, 0.03, 0.38, 12]} />
            <meshStandardMaterial color="#64748B" metalness={0.7} roughness={0.3} />
          </mesh>
          {[0, 1, 2, 3, 4].map((i) => {
            const ang = (i / 5) * Math.PI * 2;
            return (
              <mesh
                key={i}
                position={[Math.cos(ang) * 0.12, 0.035, Math.sin(ang) * 0.12]}
                rotation={[0, -ang, 0]}
              >
                <boxGeometry args={[0.24, 0.022, 0.028]} />
                <meshStandardMaterial color="#475569" metalness={0.7} roughness={0.3} />
              </mesh>
            );
          })}
          <RoundedBox args={[0.46, 0.07, 0.44]} radius={0.03} position={[0, 0.42, 0]} castShadow>
            <meshPhysicalMaterial color="#4F4466" roughness={0.85} />
          </RoundedBox>
          <RoundedBox args={[0.42, 0.5, 0.065]} radius={0.03} position={[0, 0.72, 0.19]} rotation={[0.08, 0, 0]} castShadow>
            <meshPhysicalMaterial color="#5E5278" roughness={0.85} />
          </RoundedBox>
        </group>
      </group>

      {/* ==================== CORKBOARD WITH POLAROIDS ABOVE DESK ==================== */}
      <group position={[1.9, 1.85, -2.85]}>
        <RoundedBox args={[1.28, 0.84, 0.03]} radius={0.008} castShadow>
          <meshStandardMaterial color="#6B4A35" roughness={0.52} />
        </RoundedBox>
        <mesh position={[0, 0, 0.017]}>
          <planeGeometry args={[1.2, 0.76]} />
          <meshBasicMaterial map={corkTex ?? undefined} />
        </mesh>
      </group>

      {/* ==================== BACK-WALL EXPERIENCE GALLERY FRAME ==================== */}
      <group
        position={[0.1, 1.85, -2.85]}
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
        <RoundedBox args={[1.18, 0.78, 0.035]} radius={0.01} castShadow>
          <meshStandardMaterial
            color="#583B29"
            emissive={hoveredTarget === "experience" ? "#FDBA74" : "#000000"}
            emissiveIntensity={0.25}
          />
        </RoundedBox>
        <mesh position={[0, 0, 0.02]}>
          <planeGeometry args={[1.1, 0.7]} />
          <meshBasicMaterial map={expWallTexture ?? undefined} />
        </mesh>
        {hoveredTarget === "experience" && (
          <Html position={[0, 0.52, 0]} center distanceFactor={5}>
            <div className="pointer-events-none whitespace-nowrap rounded-full border border-[#FDBA74]/65 bg-[#0F1629]/95 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#FAF3E8]">
              Gallery · Experience
            </div>
          </Html>
        )}
      </group>

      {/* ==================== RIGHT-WALL SKILLS MATRIX BOARD ==================== */}
      <group
        position={[3.14, 1.75, -0.55]}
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
        <RoundedBox args={[1.18, 0.78, 0.035]} radius={0.01} castShadow>
          <meshStandardMaterial
            color="#583B29"
            emissive={hoveredTarget === "skills" ? "#B8A9E8" : "#000000"}
            emissiveIntensity={0.25}
          />
        </RoundedBox>
        <mesh position={[0, 0, 0.02]}>
          <planeGeometry args={[1.1, 0.7]} />
          <meshBasicMaterial map={skillsWallTexture ?? undefined} />
        </mesh>
        {hoveredTarget === "skills" && (
          <Html position={[0, 0.52, 0]} center distanceFactor={5}>
            <div className="pointer-events-none whitespace-nowrap rounded-full border border-[#B8A9E8]/65 bg-[#0F1629]/95 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#FAF3E8]">
              Tech Board · Skills
            </div>
          </Html>
        )}
      </group>

      {/* ==================== RIGHT-SIDE CREDENZA & CONTACT COMM CONSOLE ==================== */}
      <group position={[2.75, 0, 0.85]} rotation={[0, -Math.PI / 2, 0]}>
        <RoundedBox args={[0.95, 0.62, 0.45]} radius={0.02} position={[0, 0.31, 0]} castShadow receiveShadow>
          <meshStandardMaterial color="#6B4A35" roughness={0.52} />
        </RoundedBox>
        <group
          position={[0, 0.67, 0]}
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
          <RoundedBox args={[0.48, 0.1, 0.22]} radius={0.016} castShadow>
            <meshStandardMaterial
              color="#3B324A"
              emissive={hoveredTarget === "contact" ? "#F0A6CA" : "#000000"}
              emissiveIntensity={0.28}
              roughness={0.45}
            />
          </RoundedBox>
          <mesh position={[0, 0.055, 0.02]}>
            <boxGeometry args={[0.32, 0.012, 0.1]} />
            <meshBasicMaterial color="#F0A6CA" />
          </mesh>
          {hoveredTarget === "contact" && (
            <Html position={[0, 0.26, 0]} center distanceFactor={5}>
              <div className="pointer-events-none whitespace-nowrap rounded-full border border-[#F0A6CA]/65 bg-[#0F1629]/95 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#FAF3E8]">
                Comm Console · Contact
              </div>
            </Html>
          )}
        </group>
      </group>
    </group>
  );
}
