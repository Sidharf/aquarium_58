"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { TANK, COLORS } from "@/data/mock";

/** Clownfish biased to bottom-right near plant */
export function OrangeFish() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const g = groupRef.current;
    if (!g) return;
    const t = state.clock.elapsedTime;
    const anchorX = TANK.width * 0.32;
    const anchorZ = TANK.depth * 0.32;
    const anchorY = -TANK.height * 0.42;

    g.position.x =
      anchorX + Math.sin(t * 0.7) * 0.25 + Math.cos(t * 1.1) * 0.08;
    g.position.z =
      anchorZ + Math.cos(t * 0.65) * 0.2 + Math.sin(t * 0.9) * 0.12;
    g.position.y =
      anchorY + Math.sin(t * 0.5) * 0.06 + Math.abs(Math.sin(t * 0.3)) * 0.05;

    g.rotation.y = Math.atan2(
      Math.cos(t * 0.7) * 0.02,
      Math.sin(t * 0.7) * 0.02
    );
    g.rotation.z = Math.sin(t * 3) * 0.08;
  });

  return (
    <group ref={groupRef}>
      <mesh castShadow rotation={[0, 0, Math.PI / 2]}>
        <capsuleGeometry args={[0.08, 0.22, 8, 14]} />
        <meshStandardMaterial color={COLORS.clownOrange} roughness={0.55} />
      </mesh>
      <mesh castShadow position={[0.02, 0, 0.075]} rotation={[0, 0, Math.PI / 2]}>
        <boxGeometry args={[0.24, 0.04, 0.14]} />
        <meshStandardMaterial color={COLORS.clownWhite} roughness={0.5} />
      </mesh>
      <mesh castShadow position={[0.02, 0, -0.075]} rotation={[0, 0, Math.PI / 2]}>
        <boxGeometry args={[0.24, 0.04, 0.14]} />
        <meshStandardMaterial color={COLORS.clownWhite} roughness={0.5} />
      </mesh>
      <mesh castShadow position={[-0.14, 0.02, 0]}>
        <coneGeometry args={[0.045, 0.09, 10]} />
        <meshStandardMaterial color={COLORS.clownOrange} />
      </mesh>
      <mesh position={[0.12, 0.03, 0.05]}>
        <sphereGeometry args={[0.018, 8, 8]} />
        <meshStandardMaterial color="#111" />
      </mesh>
    </group>
  );
}
