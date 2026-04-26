"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface ParticleFieldProps {
  count?: number;
  className?: string;
  /** Intensity multiplier: 1 = calm, 2 = energetic. */
  intensity?: number;
}

function Points({ count = 2400, intensity = 1 }: { count?: number; intensity?: number }) {
  const ref = useRef<THREE.Points>(null!);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const radius = THREE.MathUtils.randFloat(2, 10);
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3 + 0] = radius * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = radius * Math.cos(phi);
    }
    return arr;
  }, [count]);

  const colors = useMemo(() => {
    const arr = new Float32Array(count * 3);
    const a = new THREE.Color("#fe2c55");
    const b = new THREE.Color("#25f4ee");
    const c = new THREE.Color("#9b4dff");
    for (let i = 0; i < count; i++) {
      const t = Math.random();
      const mix = t < 0.5 ? a.clone().lerp(c, t * 2) : c.clone().lerp(b, (t - 0.5) * 2);
      arr[i * 3 + 0] = mix.r;
      arr[i * 3 + 1] = mix.g;
      arr[i * 3 + 2] = mix.b;
    }
    return arr;
  }, [count]);

  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.06 * intensity;
    ref.current.rotation.x += delta * 0.02 * intensity;
    const t = state.clock.getElapsedTime();
    ref.current.position.y = Math.sin(t * 0.4) * 0.2;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        sizeAttenuation
        vertexColors
        transparent
        opacity={0.85}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export function ParticleField({
  count = 2400,
  intensity = 1,
  className,
}: ParticleFieldProps) {
  return (
    <div className={className} aria-hidden>
      <Canvas
        camera={{ position: [0, 0, 6], fov: 65 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 1.5]}
      >
        <Points count={count} intensity={intensity} />
      </Canvas>
    </div>
  );
}
