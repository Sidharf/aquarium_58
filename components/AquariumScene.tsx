"use client";

import { Suspense, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import {
  SCUM_CLEAR_RATE,
  SCUM_SECONDS_TO_FULL,
  TANK,
  COLORS,
} from "@/data/mock";
import { useTank } from "@/components/tank-context";
import { Waterline } from "@/components/features/Waterline";
import { TankFilter } from "@/components/features/TankFilter";
import { BlueFish } from "@/components/features/BlueFish";
import { Shipwreck } from "@/components/features/Shipwreck";
import { OrangeFish } from "@/components/features/OrangeFish";
import { Seaplant } from "@/components/features/Seaplant";

const SPARKLE = 400;

function ScumGlass() {
  const { scumAmountRef } = useTank();
  const matRef = useRef<THREE.MeshBasicMaterial>(null);
  const hd = TANK.depth / 2;

  useFrame(() => {
    const m = matRef.current;
    if (!m) return;
    const a = scumAmountRef.current;
    m.opacity = 0.08 + a * 0.82;
  });

  return (
    <mesh position={[0, 0, hd - 0.025]} renderOrder={2}>
      <planeGeometry args={[TANK.width * 0.995, TANK.height * 0.995]} />
      <meshBasicMaterial
        ref={matRef}
        color={COLORS.scum}
        transparent
        depthWrite={false}
        opacity={0.1}
      />
    </mesh>
  );
}

function WaterSparkles() {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const p = new Float32Array(SPARKLE * 3);
    const hw = TANK.width / 2 - 0.1;
    const hh = TANK.height / 2 - 0.15;
    const hd = TANK.depth / 2 - 0.1;
    for (let i = 0; i < SPARKLE; i++) {
      p[i * 3] = (Math.random() - 0.5) * 2 * hw;
      p[i * 3 + 1] = (Math.random() - 0.5) * 2 * hh;
      p[i * 3 + 2] = (Math.random() - 0.5) * 2 * hd;
    }
    return p;
  }, []);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.03;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={SPARKLE}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color={COLORS.primary1}
        size={0.018}
        transparent
        opacity={0.35}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function ScumTick() {
  const { filterOn, scumAmountRef } = useTank();
  useFrame((_, dt) => {
    if (filterOn) {
      scumAmountRef.current = Math.max(
        0,
        scumAmountRef.current - SCUM_CLEAR_RATE * dt
      );
    } else {
      scumAmountRef.current = Math.min(
        1,
        scumAmountRef.current + dt / SCUM_SECONDS_TO_FULL
      );
    }
  });
  return null;
}

function TankShell() {
  const hw = TANK.width / 2;
  const hh = TANK.height / 2;
  const hd = TANK.depth / 2;

  const sideGlass = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color("#c8e8f0"),
        metalness: 0,
        roughness: 0.08,
        transmission: 0.9,
        thickness: 0.15,
        transparent: true,
        opacity: 0.32,
        side: THREE.DoubleSide,
      }),
    []
  );

  return (
    <group>
      <mesh position={[0, 0, -hd]} receiveShadow>
        <planeGeometry args={[TANK.width, TANK.height]} />
        <meshStandardMaterial
          color={COLORS.waterDeep}
          roughness={1}
          metalness={0}
        />
      </mesh>
      <mesh
        position={[0, -hh + 0.02, 0]}
        receiveShadow
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <planeGeometry args={[TANK.width * 0.98, TANK.depth * 0.98]} />
        <meshStandardMaterial color={COLORS.sand} roughness={0.95} />
      </mesh>
      <mesh position={[-hw, 0, 0]} rotation={[0, Math.PI / 2, 0]} material={sideGlass}>
        <planeGeometry args={[TANK.depth, TANK.height]} />
      </mesh>
      <mesh position={[hw, 0, 0]} rotation={[0, -Math.PI / 2, 0]} material={sideGlass}>
        <planeGeometry args={[TANK.depth, TANK.height]} />
      </mesh>
      <mesh position={[0, hh, 0]} rotation={[-Math.PI / 2, 0, 0]} material={sideGlass}>
        <planeGeometry args={[TANK.width, TANK.depth]} />
      </mesh>
      <mesh position={[0, 0, hd]} rotation={[0, Math.PI, 0]} material={sideGlass}>
        <planeGeometry args={[TANK.width, TANK.height]} />
      </mesh>
    </group>
  );
}

export function AquariumScene() {
  return (
    <>
      <color attach="background" args={[COLORS.bg]} />
      <fog attach="fog" args={[COLORS.waterDeep, 4, 14]} />

      <ambientLight intensity={0.35} />
      <directionalLight
        position={[3, 5, 4]}
        intensity={1.1}
        castShadow
        shadow-mapSize={[2048, 2048]}
      />
      <pointLight position={[-2, 1, 2]} intensity={0.5} color={COLORS.primary1} />
      <pointLight position={[2, 0.5, 1]} intensity={0.35} color={COLORS.primary2} />

      <ScumTick />

      <group>
        <TankShell />
        <WaterSparkles />
        <Suspense fallback={null}>
          <Waterline />
          <TankFilter />
          <BlueFish />
          <Shipwreck />
          <OrangeFish />
          <Seaplant />
        </Suspense>
        <ScumGlass />
      </group>
    </>
  );
}
