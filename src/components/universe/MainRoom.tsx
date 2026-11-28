"use client";

import * as THREE from "three";

export default function MainRoom() {
  return (
    <group>
      {/* Main orbital deck floor */}
      <mesh position={[0, -0.08, 0]} receiveShadow>
        <cylinderGeometry args={[6.2, 6.5, 0.16, 48]} />
        <meshStandardMaterial
          color="#151028"
          roughness={0.55}
          metalness={0.45}
        />
      </mesh>

      {/* Subtle glowing orbital floor rings */}
      <mesh position={[0, 0.005, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.1, 2.14, 64]} />
        <meshBasicMaterial color="#7552B8" transparent opacity={0.55} />
      </mesh>
      <mesh position={[0, 0.005, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[4.3, 4.35, 64]} />
        <meshBasicMaterial color="#B69AFF" transparent opacity={0.35} />
      </mesh>
      <mesh position={[0, 0.005, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[5.9, 5.95, 64]} />
        <meshBasicMaterial color="#E7A9D2" transparent opacity={0.22} />
      </mesh>

      {/* Panoramic cosmic window frame at the back of the station */}
      <group position={[0, 2.2, -4.6]}>
        {/* Lower sill */}
        <mesh position={[0, -2.0, 0]}>
          <boxGeometry args={[9.4, 0.35, 0.45]} />
          <meshStandardMaterial color="#21153A" roughness={0.4} metalness={0.6} />
        </mesh>

        {/* Upper arch beam */}
        <mesh position={[0, 2.2, 0]}>
          <boxGeometry args={[9.6, 0.28, 0.5]} />
          <meshStandardMaterial color="#21153A" roughness={0.4} metalness={0.6} />
        </mesh>

        {/* Left & right structural pillars */}
        <mesh position={[-4.55, 0.1, 0]}>
          <boxGeometry args={[0.32, 4.4, 0.5]} />
          <meshStandardMaterial color="#21153A" roughness={0.4} metalness={0.6} />
        </mesh>
        <mesh position={[4.55, 0.1, 0]}>
          <boxGeometry args={[0.32, 4.4, 0.5]} />
          <meshStandardMaterial color="#21153A" roughness={0.4} metalness={0.6} />
        </mesh>

        {/* Subtle vertical mullions */}
        {[-2.2, 2.2].map((x) => (
          <mesh key={x} position={[x, 0.1, 0]}>
            <boxGeometry args={[0.07, 4.1, 0.14]} />
            <meshStandardMaterial
              color="#7552B8"
              emissive="#7552B8"
              emissiveIntensity={0.25}
              metalness={0.7}
              roughness={0.3}
            />
          </mesh>
        ))}

        {/* Tinted panoramic glass pane */}
        <mesh position={[0, 0.1, -0.05]}>
          <planeGeometry args={[8.9, 4.0]} />
          <meshPhysicalMaterial
            color="#B69AFF"
            transparent
            opacity={0.05}
            roughness={0.1}
            metalness={0.1}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>

      {/* Curved overhead station ribs */}
      {[-2.6, 0, 2.6].map((x, idx) => (
        <mesh
          key={idx}
          position={[x, 3.85, -1.5]}
          rotation={[0.25, 0, 0]}
        >
          <boxGeometry args={[0.16, 0.18, 6.2]} />
          <meshStandardMaterial
            color="#21153A"
            emissive="#7552B8"
            emissiveIntensity={0.15}
            metalness={0.65}
            roughness={0.35}
          />
        </mesh>
      ))}
    </group>
  );
}
