"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import {
  CatmullRomCurve3,
  Group,
  MeshStandardMaterial,
  Vector3,
} from "three";

const steamPaths = [
  new CatmullRomCurve3([
    new Vector3(-0.34, 0, 0),
    new Vector3(-0.5, 0.45, 0.05),
    new Vector3(-0.18, 0.95, -0.02),
    new Vector3(-0.34, 1.45, 0.03),
  ]),
  new CatmullRomCurve3([
    new Vector3(0, 0.05, 0),
    new Vector3(0.2, 0.5, 0.02),
    new Vector3(-0.08, 1.05, -0.03),
    new Vector3(0.12, 1.65, 0),
  ]),
  new CatmullRomCurve3([
    new Vector3(0.36, 0, 0),
    new Vector3(0.52, 0.42, -0.03),
    new Vector3(0.26, 0.9, 0.03),
    new Vector3(0.44, 1.35, 0),
  ]),
];

const steamMaterial = new MeshStandardMaterial({
  color: "#ffffff",
  transparent: true,
  opacity: 0.42,
  roughness: 0.2,
});

export function Steam({ reducedMotion = false }: { reducedMotion?: boolean }) {
  const steam = useRef<Group>(null);

  useFrame(({ clock }) => {
    if (!steam.current || reducedMotion) return;
    const time = clock.getElapsedTime();
    steam.current.position.y = Math.sin(time * 0.75) * 0.06;
    steam.current.rotation.y = Math.sin(time * 0.45) * 0.14;
  });

  return (
    <group ref={steam} position={[0, 0.93, 0]}>
      {steamPaths.map((curve, index) => (
        <mesh
          key={index}
          material={steamMaterial}
          position-z={index === 1 ? 0.02 : -0.02}
        >
          <tubeGeometry args={[curve, 28, 0.025, 8, false]} />
        </mesh>
      ))}
    </group>
  );
}
