"use client";

import { Canvas } from "@react-three/fiber";
import { TankProvider } from "@/components/tank-context";
import { AquariumScene } from "@/components/AquariumScene";

export default function AquariumClient() {
  return (
    <TankProvider>
      <Canvas
        className="h-full w-full touch-none"
        shadows
        camera={{ position: [0, 0.15, 4.6], fov: 42, near: 0.1, far: 80 }}
        gl={{ antialias: true, alpha: false }}
        dpr={[1, 2]}
      >
        <AquariumScene />
      </Canvas>
    </TankProvider>
  );
}
