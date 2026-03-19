"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { TANK, COLORS } from "@/data/mock";

export function Seaplant() {
  const gRef = useRef<THREE.Group>(null);
  useFrame((s) => {
    if (gRef.current) {
      gRef.current.rotation.z = Math.sin(s.clock.elapsedTime * 0.8) * 0.12;
    }
  });
  const x = TANK.width * 0.36;
  const z = TANK.depth * 0.38;
  const y = -TANK.height * 0.48;
  return (
    <group ref={gRef} position={[x, y, z]}>
      {[0, 0.08, -0.06].map((off, i) => (
        <mesh key={i} position={[off * 0.5, 0.35 + i * 0.05, off]} castShadow>
          <cylinderGeometry args={[0.02, 0.04, 0.75, 6]} />
          <meshStandardMaterial color={COLORS.accent3} roughness={0.6} />
        </mesh>
      ))}
    </group>
  );
}
