"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Text } from "@react-three/drei";
import { TANK, COLORS } from "@/data/mock";
import { useTank } from "@/components/tank-context";

/** Top-left metal canister filter with click toggle on cap */
export function TankFilter() {
  const { filterOn, toggleFilter } = useTank();
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.4) * 0.04;
    }
  });

  const x = -TANK.width * 0.38;
  const z = -TANK.depth * 0.25;
  const baseY = TANK.height * 0.35;

  return (
    <group ref={groupRef} position={[x, baseY, z]}>
      <mesh castShadow receiveShadow position={[0, -0.35, 0]}>
        <cylinderGeometry args={[0.14, 0.16, 0.7, 32]} />
        <meshStandardMaterial
          color="#9aa3ad"
          metalness={0.92}
          roughness={0.28}
        />
      </mesh>
      <mesh castShadow position={[0, 0.02, 0]}>
        <cylinderGeometry args={[0.17, 0.14, 0.12, 32]} />
        <meshStandardMaterial
          color="#7a828c"
          metalness={0.9}
          roughness={0.32}
        />
      </mesh>
      <mesh
        castShadow
        position={[0, 0.12, 0]}
        onClick={(e) => {
          e.stopPropagation();
          toggleFilter();
        }}
        onPointerOver={() => {
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          document.body.style.cursor = "auto";
        }}
      >
        <cylinderGeometry args={[0.09, 0.09, 0.08, 24]} />
        <meshStandardMaterial
          color={filterOn ? COLORS.accent3 : "#555"}
          metalness={0.4}
          roughness={0.35}
          emissive={filterOn ? "#1a4030" : "#000000"}
          emissiveIntensity={filterOn ? 0.25 : 0}
        />
      </mesh>
      <Text
        position={[0.28, -0.1, 0]}
        fontSize={0.06}
        color="#6B7280"
        anchorX="left"
      >
        {filterOn ? "Filter ON" : "Filter OFF"}
      </Text>
    </group>
  );
}
