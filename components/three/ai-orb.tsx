"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sphere, Environment } from "@react-three/drei";
import { Suspense, useRef } from "react";
import * as THREE from "three";

function Orb() {
  const groupRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.15;
    }
    if (innerRef.current) {
      innerRef.current.rotation.x = t * 0.4;
      innerRef.current.rotation.z = t * 0.2;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Outer distorted glowing sphere */}
      <Float speed={1.4} rotationIntensity={0.6} floatIntensity={1.2}>
        <Sphere args={[1.3, 64, 64]}>
          <MeshDistortMaterial
            color="#a855f7"
            attach="material"
            distort={0.45}
            speed={2}
            roughness={0.1}
            metalness={0.9}
            emissive="#7c3aed"
            emissiveIntensity={0.6}
          />
        </Sphere>
      </Float>

      {/* Inner bright core */}
      <mesh ref={innerRef}>
        <icosahedronGeometry args={[0.55, 1]} />
        <meshStandardMaterial
          color="#60a5fa"
          emissive="#3b82f6"
          emissiveIntensity={1.2}
          metalness={0.8}
          roughness={0.2}
          wireframe
        />
      </mesh>

      {/* Halo ring */}
      <mesh rotation={[Math.PI / 2.4, 0, 0]}>
        <torusGeometry args={[1.9, 0.015, 16, 200]} />
        <meshBasicMaterial color="#c084fc" transparent opacity={0.7} />
      </mesh>
      <mesh rotation={[Math.PI / 3, Math.PI / 4, 0]}>
        <torusGeometry args={[2.15, 0.01, 16, 200]} />
        <meshBasicMaterial color="#60a5fa" transparent opacity={0.55} />
      </mesh>
    </group>
  );
}

export default function AIOrb({ className = "" }: { className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.6} />
        <pointLight position={[5, 5, 5]} intensity={1.5} color="#a855f7" />
        <pointLight position={[-5, -5, -5]} intensity={1} color="#3b82f6" />
        <pointLight position={[0, 5, -5]} intensity={0.8} color="#ec4899" />
        <Suspense fallback={null}>
          <Orb />
          <Environment preset="night" />
        </Suspense>
      </Canvas>
      {/* Soft halo glow behind canvas */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 h-[60%] w-[60%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-purple-500/40 via-blue-500/30 to-pink-500/30 blur-3xl" />
      </div>
    </div>
  );
}
