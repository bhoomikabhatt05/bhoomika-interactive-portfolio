"use client";

import * as THREE from "three";

export default function MainRoom() {
  return (
    <group>
      {/* Glossy Reflective Observatory Floor */}
      <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[16, 12]} />
        <meshStandardMaterial
          color="#0B1124"
          roughness={0.22}
          metalness={0.78}
        />
      </mesh>

      {/* Floor glowing neon strips */}
      <mesh position={[0, 0.01, -2.9]}>
        <boxGeometry args={[10, 0.02, 0.05]} />
        <meshBasicMaterial color="#00E5FF" />
      </mesh>
      <mesh position={[0, 0.01, 2.2]}>
        <boxGeometry args={[10, 0.02, 0.05]} />
        <meshBasicMaterial color="#FF4FD8" />
      </mesh>

      {/* Space-Station Back Wall with True Circular Porthole Mask */}
      <group position={[0, 2.0, -3.5]}>
        {/* Circular-cutout wall mask so no square corners peek behind the porthole */}
        <mesh position={[0, 0, 0]}>
          <ringGeometry args={[2.12, 7.5, 64]} />
          <meshStandardMaterial
            color="#11182F"
            roughness={0.4}
            metalness={0.55}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* Massive Circular Porthole Frame */}
        <mesh>
          <torusGeometry args={[2.15, 0.16, 20, 72]} />
          <meshStandardMaterial color="#1E293B" metalness={0.8} roughness={0.25} />
        </mesh>
        {/* Inner Electric Cyan Neon Ring */}
        <mesh position={[0, 0, 0.1]}>
          <torusGeometry args={[2.02, 0.028, 12, 72]} />
          <meshBasicMaterial color="#00E5FF" />
        </mesh>
        {/* Outer Neon Magenta Ring */}
        <mesh position={[0, 0, 0.12]}>
          <torusGeometry args={[2.32, 0.028, 12, 72]} />
          <meshBasicMaterial color="#FF4FD8" />
        </mesh>

        {/* Ribbed Conduit Pipes flanking the Porthole */}
        {[-3.1, -3.45, 3.1, 3.45].map((x, idx) => (
          <mesh key={idx} position={[x, 0, 0.18]}>
            <cylinderGeometry args={[0.07, 0.07, 4.4, 16]} />
            <meshStandardMaterial color="#334155" metalness={0.75} roughness={0.3} />
          </mesh>
        ))}

        {/* Horizontal Neon Wall Light Strips (like Image 3) */}
        {[-1.1, -0.4, 0.4, 1.1].map((y, idx) => (
          <group key={idx}>
            <mesh position={[-3.9, y, 0.2]}>
              <boxGeometry args={[1.4, 0.035, 0.03]} />
              <meshBasicMaterial color={idx % 2 === 0 ? "#00E5FF" : "#FF4FD8"} />
            </mesh>
            <mesh position={[3.9, y, 0.2]}>
              <boxGeometry args={[1.4, 0.035, 0.03]} />
              <meshBasicMaterial color={idx % 2 === 0 ? "#FF4FD8" : "#00E5FF"} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Curved Observatory Ceiling with Glowing Skylight Ring */}
      <group position={[0, 4.2, -1.0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <planeGeometry args={[14, 10]} />
          <meshStandardMaterial color="#090E1E" roughness={0.5} metalness={0.4} />
        </mesh>
        <mesh position={[0, -0.05, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.4, 0.04, 12, 64]} />
          <meshBasicMaterial color="#FF4FD8" />
        </mesh>
        <mesh position={[0, -0.06, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.7, 0.03, 12, 64]} />
          <meshBasicMaterial color="#00E5FF" />
        </mesh>
      </group>

      {/* Left & Right Side Walls */}
      <mesh position={[-5.5, 2.1, -0.8]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[8, 4.6]} />
        <meshStandardMaterial color="#0E152B" roughness={0.55} metalness={0.35} />
      </mesh>
      <mesh position={[5.5, 2.1, -0.8]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[8, 4.6]} />
        <meshStandardMaterial color="#0E152B" roughness={0.55} metalness={0.35} />
      </mesh>

      {/* Cozy-Futuristic Ergonomic Chair on Left */}
      <group position={[-2.4, 0, 0.95]} rotation={[0, 0.45, 0]}>
        <mesh position={[0, 0.45, 0]}>
          <boxGeometry args={[0.58, 0.1, 0.54]} />
          <meshStandardMaterial color="#1E293B" roughness={0.5} />
        </mesh>
        <mesh position={[0, 0.92, -0.22]} rotation={[-0.12, 0, 0]}>
          <boxGeometry args={[0.52, 0.85, 0.1]} />
          <meshStandardMaterial color="#1E293B" roughness={0.5} />
        </mesh>
        <mesh position={[0, 0.22, 0]}>
          <cylinderGeometry args={[0.05, 0.05, 0.42, 12]} />
          <meshStandardMaterial color="#64748B" metalness={0.8} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0.04, 0]}>
          <cylinderGeometry args={[0.32, 0.32, 0.04, 16]} />
          <meshStandardMaterial color="#475569" metalness={0.7} roughness={0.3} />
        </mesh>
      </group>

      {/* Subtle glass reflection overlay on floor */}
      <mesh position={[0, 0.005, -0.5]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.5, 1.54, 48]} />
        <meshBasicMaterial color="#00E5FF" transparent opacity={0.35} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}
