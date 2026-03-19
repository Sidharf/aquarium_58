"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { TANK, COLORS } from "@/data/mock";

const BUBBLE_COUNT = 180;

export function Waterline() {
  const meshRef = useRef<THREE.Mesh>(null);
  const t = useRef(0);
  const bubbleRef = useRef<THREE.Points>(null);

  const { positions, phases } = useMemo(() => {
    const positions = new Float32Array(BUBBLE_COUNT * 3);
    const phases = new Float32Array(BUBBLE_COUNT);
    for (let i = 0; i < BUBBLE_COUNT; i++) {
      positions[i * 3] = (Math.random() - 0.5) * TANK.width * 0.85;
      positions[i * 3 + 1] = Math.random() * TANK.height * 0.35 - 0.2;
      positions[i * 3 + 2] = (Math.random() - 0.5) * TANK.depth * 0.85;
      phases[i] = Math.random() * Math.PI * 2;
    }
    return { positions, phases };
  }, []);

  useFrame((_, dt) => {
    t.current += dt;
    if (meshRef.current) {
      meshRef.current.position.x = Math.sin(t.current * 0.6) * 0.04;
    }
    if (bubbleRef.current) {
      const pos = bubbleRef.current.geometry.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < BUBBLE_COUNT; i++) {
        const y = pos.getY(i);
        const speed = 0.35 + (phases[i] % 1) * 0.4;
        let ny = y + speed * dt;
        const top = TANK.height * 0.5 - 0.05;
        if (ny > top) {
          ny = -TANK.height * 0.45 + Math.random() * 0.2;
          pos.setX(i, (Math.random() - 0.5) * TANK.width * 0.85);
          pos.setZ(i, (Math.random() - 0.5) * TANK.depth * 0.85);
        }
        pos.setY(i, ny);
      }
      pos.needsUpdate = true;
    }
  });

  const y = TANK.height * 0.5 - 0.02;

  return (
    <group position={[0, y, 0]}>
      <mesh ref={meshRef} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[TANK.width * 0.96, TANK.depth * 0.96, 48, 48]} />
        <meshPhysicalMaterial
          color={COLORS.waterShallow}
          transparent
          opacity={0.55}
          roughness={0.15}
          metalness={0.05}
          transmission={0.65}
          thickness={0.4}
          envMapIntensity={1}
        />
      </mesh>
      <points ref={bubbleRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={BUBBLE_COUNT}
            array={positions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#ffffff"
          size={0.028}
          transparent
          opacity={0.55}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}
