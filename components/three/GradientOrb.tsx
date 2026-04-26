"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function Orb({ intensity = 1 }: { intensity?: number }) {
  const mesh = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    if (!mesh.current) return;
    const t = state.clock.getElapsedTime();
    mesh.current.rotation.y = t * 0.4 * intensity;
    mesh.current.rotation.x = Math.sin(t * 0.2) * 0.3;
    const s = 1 + Math.sin(t * 0.8) * 0.04;
    mesh.current.scale.set(s, s, s);
  });

  return (
    <mesh ref={mesh}>
      <icosahedronGeometry args={[1.4, 4]} />
      <meshPhysicalMaterial
        color="#fe2c55"
        metalness={0.75}
        roughness={0.2}
        iridescence={1}
        iridescenceIOR={1.7}
        sheen={1}
        sheenColor="#25f4ee"
        clearcoat={1}
        clearcoatRoughness={0.1}
      />
    </mesh>
  );
}

export function GradientOrb({
  intensity = 1,
  className,
}: {
  intensity?: number;
  className?: string;
}) {
  return (
    <div className={className} aria-hidden>
      <Canvas
        camera={{ position: [0, 0, 4.4], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 1.5]}
      >
        <ambientLight intensity={0.3} />
        <directionalLight position={[3, 3, 3]} intensity={2} color="#ffffff" />
        <directionalLight position={[-3, -1, 2]} intensity={1.5} color="#25f4ee" />
        <pointLight position={[0, 3, 3]} intensity={1.2} color="#fe2c55" />
        <Orb intensity={intensity} />
      </Canvas>
    </div>
  );
}
