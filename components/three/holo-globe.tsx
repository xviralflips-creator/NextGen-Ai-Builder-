"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

function Globe() {
  const ref = useRef<THREE.Group>(null);
  useFrame((s) => {
    if (ref.current) ref.current.rotation.y = s.clock.getElapsedTime() * 0.25;
  });
  return (
    <group ref={ref}>
      <mesh>
        <sphereGeometry args={[1.2, 48, 48]} />
        <meshBasicMaterial color="#3b82f6" wireframe transparent opacity={0.45} />
      </mesh>
      <mesh>
        <sphereGeometry args={[1.21, 24, 24]} />
        <meshBasicMaterial color="#a855f7" wireframe transparent opacity={0.25} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.6, 0.005, 16, 200]} />
        <meshBasicMaterial color="#22d3ee" />
      </mesh>
      <mesh rotation={[0, Math.PI / 4, Math.PI / 6]}>
        <torusGeometry args={[1.5, 0.005, 16, 200]} />
        <meshBasicMaterial color="#ec4899" />
      </mesh>
    </group>
  );
}

export default function HoloGlobe({ className = "" }: { className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <Canvas camera={{ position: [0, 0, 4], fov: 45 }} dpr={[1, 2]} gl={{ alpha: true }}>
        <ambientLight intensity={0.6} />
        <pointLight position={[3, 3, 3]} color="#a855f7" intensity={1.2} />
        <Globe />
      </Canvas>
    </div>
  );
}
