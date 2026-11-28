"use client";

export default function MainRoom() {
  return (
    <group>
      {/* Floating White-Ceramic & Titanium Robo-Solar Island */}
      <mesh position={[0, -0.14, 0]}>
        <cylinderGeometry args={[5.8, 5.2, 0.28, 64]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.32} metalness={0.12} />
      </mesh>

      {/* Lower thruster / titanium hull ring */}
      <mesh position={[0, -0.36, 0]}>
        <cylinderGeometry args={[4.6, 3.2, 0.22, 48]} />
        <meshStandardMaterial color="#94A3B8" roughness={0.35} metalness={0.55} />
      </mesh>

      {/* Glowing cyan hover-thruster core underneath */}
      <mesh position={[0, -0.5, 0]}>
        <cylinderGeometry args={[2.4, 1.4, 0.1, 36]} />
        <meshBasicMaterial color="#06B6D4" transparent opacity={0.75} />
      </mesh>

      {/* Outer colorful rim accent */}
      <mesh position={[0, 0.005, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[5.55, 5.75, 64]} />
        <meshBasicMaterial color="#2563EB" transparent opacity={0.75} />
      </mesh>

      {/* Inner solar orbital tracks on the deck */}
      <mesh position={[0, 0.008, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.1, 2.15, 64]} />
        <meshBasicMaterial color="#06B6D4" transparent opacity={0.75} />
      </mesh>
      <mesh position={[0, 0.008, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[3.6, 3.65, 64]} />
        <meshBasicMaterial color="#F59E0B" transparent opacity={0.6} />
      </mesh>
      <mesh position={[0, 0.008, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[4.8, 4.84, 64]} />
        <meshBasicMaterial color="#F43F5E" transparent opacity={0.45} />
      </mesh>
    </group>
  );
}
