"use client";

import { useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { COLORS, BLUE_FISH_WIGGLE_SEC } from "@/data/mock";

export function BlueFish() {
  const groupRef = useRef<THREE.Group>(null);
  const wiggleEndRef = useRef(0);
  const [wiggling, setWiggling] = useState(false);
  const { clock } = useThree();

  useFrame(() => {
    const g = groupRef.current;
    if (!g) return;
    const now = clock.elapsedTime;

    const isW = now < wiggleEndRef.current;
    if (!isW && wiggling) setWiggling(false);

    const wander =
      Math.sin(now * 0.35) * 0.15 + Math.cos(now * 0.27) * 0.12;
    const wanderZ =
      Math.cos(now * 0.31) * 0.12 + Math.sin(now * 0.22) * 0.1;

    g.position.x = wander;
    g.position.y = Math.sin(now * 0.2) * 0.08;
    g.position.z = wanderZ;

    const wiggleSpeed = isW ? 28 : 2;
    g.rotation.z = Math.sin(now * wiggleSpeed) * (isW ? 0.35 : 0.06);
    g.rotation.y =
      Math.sin(now * 0.5) * 0.2 + (isW ? Math.sin(now * 20) * 0.15 : 0);

    const eyeScale = isW ? 1.35 : 1;
    const eyes = g.getObjectByName("eyes") as THREE.Group | null;
    if (eyes) eyes.scale.setScalar(eyeScale);
  });

  const onClick = (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    wiggleEndRef.current = clock.elapsedTime + BLUE_FISH_WIGGLE_SEC;
    setWiggling(true);
  };

  return (
    <group ref={groupRef} position={[0, 0.05, 0.15]}>
      <group
        onClick={onClick}
        onPointerOver={() => {
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          document.body.style.cursor = "auto";
        }}
      >
        <mesh castShadow rotation={[0, 0, Math.PI / 2]}>
          <capsuleGeometry args={[0.11, 0.38, 8, 16]} />
          <meshStandardMaterial
            color={COLORS.blueFish}
            metalness={0.15}
            roughness={0.45}
          />
        </mesh>
        <mesh castShadow position={[-0.22, 0.02, 0]} rotation={[0, 0, -0.4]}>
          <coneGeometry args={[0.07, 0.14, 12]} />
          <meshStandardMaterial color={COLORS.fishYellow} roughness={0.5} />
        </mesh>
        <mesh castShadow position={[0.22, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <coneGeometry args={[0.09, 0.16, 10]} />
          <meshStandardMaterial color={COLORS.fishYellow} roughness={0.5} />
        </mesh>
        <mesh castShadow position={[0.12, 0.1, 0.08]}>
          <sphereGeometry args={[0.035, 12, 12]} />
          <meshStandardMaterial color={COLORS.fishYellow} roughness={0.4} />
        </mesh>
        <mesh castShadow position={[0.12, 0.1, -0.08]}>
          <sphereGeometry args={[0.035, 12, 12]} />
          <meshStandardMaterial color={COLORS.fishYellow} roughness={0.4} />
        </mesh>
        <group name="eyes" position={[0.2, 0.04, 0]}>
          <mesh position={[0, 0, 0.06]}>
            <sphereGeometry args={[0.028, 10, 10]} />
            <meshStandardMaterial color="#ffffff" />
          </mesh>
          <mesh position={[0, 0, -0.06]}>
            <sphereGeometry args={[0.028, 10, 10]} />
            <meshStandardMaterial color="#ffffff" />
          </mesh>
          <mesh position={[0.018, 0, 0.06]}>
            <sphereGeometry args={[0.012, 8, 8]} />
            <meshStandardMaterial color="#0a0a0a" />
          </mesh>
          <mesh position={[0.018, 0, -0.06]}>
            <sphereGeometry args={[0.012, 8, 8]} />
            <meshStandardMaterial color="#0a0a0a" />
          </mesh>
        </group>
      </group>
    </group>
  );
}
