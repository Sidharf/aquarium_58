"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Text } from "@react-three/drei";
import { TANK } from "@/data/mock";

export function Shipwreck() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y =
        -0.35 + Math.sin(state.clock.elapsedTime * 0.15) * 0.02;
    }
  });

  const x = -TANK.width * 0.32;
  const z = TANK.depth * 0.15;
  const y = -TANK.height * 0.38;

  return (
    <group ref={groupRef} position={[x, y, z]} rotation={[0.12, -0.5, 0.08]}>
      <mesh castShadow receiveShadow rotation={[0.1, 0, 0.15]}>
        <boxGeometry args={[0.85, 0.22, 0.35]} />
        <meshStandardMaterial color="#4a3728" roughness={0.85} metalness={0.1} />
      </mesh>
      <mesh castShadow position={[0.25, 0.18, 0]} rotation={[0.4, 0, -0.2]}>
        <boxGeometry args={[0.35, 0.5, 0.12]} />
        <meshStandardMaterial color="#3d2d20" roughness={0.9} />
      </mesh>
      <mesh castShadow position={[-0.35, 0.05, 0]} rotation={[0, 0, -0.5]}>
        <boxGeometry args={[0.45, 0.08, 0.28]} />
        <meshStandardMaterial color="#5c4330" roughness={0.8} />
      </mesh>
      <mesh castShadow position={[0, -0.05, 0.12]}>
        <cylinderGeometry args={[0.04, 0.05, 0.55, 8]} />
        <meshStandardMaterial color="#2a2018" roughness={0.7} />
      </mesh>
      <Text
        position={[0, 0.02, 0.19]}
        rotation={[-0.1, 0, 0]}
        fontSize={0.09}
        color="#000000"
        anchorX="center"
        anchorY="middle"
      >
        seabench
      </Text>
    </group>
  );
}
