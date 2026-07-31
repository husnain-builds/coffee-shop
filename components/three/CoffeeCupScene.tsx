"use client";

import { useRef } from "react";
import { ContactShadows } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useReducedMotion } from "framer-motion";
import { DoubleSide, Group, MathUtils } from "three";
import { Steam } from "./Steam";

function Cup({ reducedMotion }: { reducedMotion: boolean }) {
  const cup = useRef<Group>(null);

  useFrame(({ clock, pointer }) => {
    if (!cup.current || reducedMotion) return;

    const time = clock.getElapsedTime();
    const scroll =
      typeof window === "undefined"
        ? 0
        : Math.min(window.scrollY / window.innerHeight, 1);

    cup.current.position.y = Math.sin(time * 0.8) * 0.07 - scroll * 0.3;
    cup.current.rotation.y = MathUtils.lerp(
      cup.current.rotation.y,
      -0.28 + pointer.x * 0.18 + time * 0.02,
      0.045,
    );
    cup.current.rotation.x = MathUtils.lerp(
      cup.current.rotation.x,
      0.08 - pointer.y * 0.08,
      0.045,
    );
    const scale = 1 - scroll * 0.08;
    cup.current.scale.setScalar(scale);
  });

  return (
    <group ref={cup} rotation={[0.08, -0.28, -0.04]}>
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[1.3, 1.06, 1.72, 64, 1, true]} />
        <meshPhysicalMaterial
          color="#f5f6f1"
          roughness={0.24}
          metalness={0.02}
          clearcoat={0.7}
          clearcoatRoughness={0.22}
          side={DoubleSide}
        />
      </mesh>

      <mesh position={[0, -0.84, 0]} receiveShadow>
        <cylinderGeometry args={[1.06, 1.06, 0.08, 64]} />
        <meshPhysicalMaterial
          color="#e9ece4"
          roughness={0.3}
          clearcoat={0.5}
        />
      </mesh>

      <mesh position={[0, 0.86, 0]}>
        <torusGeometry args={[1.22, 0.1, 20, 72]} />
        <meshPhysicalMaterial
          color="#f9faf7"
          roughness={0.2}
          clearcoat={0.8}
        />
      </mesh>

      <mesh position={[0, 0.8, 0]}>
        <cylinderGeometry args={[1.18, 1.18, 0.045, 64]} />
        <meshPhysicalMaterial
          color="#382117"
          roughness={0.18}
          clearcoat={0.9}
        />
      </mesh>

      <mesh position={[1.3, 0.02, 0]} rotation={[0, 0, 0.04]} castShadow>
        <torusGeometry args={[0.61, 0.15, 24, 72]} />
        <meshPhysicalMaterial
          color="#f3f5ef"
          roughness={0.24}
          clearcoat={0.65}
        />
      </mesh>

      <Steam reducedMotion={reducedMotion} />
    </group>
  );
}

export default function CoffeeCupScene() {
  const prefersReducedMotion = useReducedMotion();
  const reducedMotion = Boolean(prefersReducedMotion);

  return (
    <Canvas
      aria-hidden="true"
      dpr={[1, 1.6]}
      camera={{ position: [0, 0.45, 6], fov: 34 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      frameloop={reducedMotion ? "demand" : "always"}
      shadows
    >
      <ambientLight intensity={1.4} />
      <directionalLight
        castShadow
        intensity={3.5}
        position={[4, 6, 4]}
        color="#fff8ee"
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <pointLight intensity={18} position={[-4, 1, 3]} color="#c5a880" />
      <Cup reducedMotion={reducedMotion} />
      <ContactShadows
        position={[0, -1.36, 0]}
        opacity={0.2}
        scale={5.5}
        blur={2.8}
        far={3}
      />
    </Canvas>
  );
}
