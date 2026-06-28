"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, type ThreeElements } from "@react-three/fiber";
import { Float, Icosahedron } from "@react-three/drei";
import * as THREE from "three";

/**
 * A grid of points displaced by a travelling sine wave — the signature
 * "particle wave" hero background. Cheap (one BufferGeometry, animated in a
 * single useFrame) and reacts subtly to the pointer.
 */
function ParticleWave() {
  const pointsRef = useRef<THREE.Points>(null);
  const COUNT = 60; // grid is COUNT x COUNT
  const SEP = 0.35;

  // Build the base grid once.
  const positions = useMemo(() => {
    const arr = new Float32Array(COUNT * COUNT * 3);
    let i = 0;
    for (let xi = 0; xi < COUNT; xi++) {
      for (let zi = 0; zi < COUNT; zi++) {
        arr[i++] = (xi - COUNT / 2) * SEP;
        arr[i++] = 0;
        arr[i++] = (zi - COUNT / 2) * SEP;
      }
    }
    return arr;
  }, []);

  useFrame((state) => {
    const pts = pointsRef.current;
    if (!pts) return;
    const time = state.clock.elapsedTime;
    const geom = pts.geometry as THREE.BufferGeometry;
    const pos = geom.attributes.position as THREE.BufferAttribute;

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const y =
        Math.sin(x * 0.6 + time) * 0.4 + Math.cos(z * 0.5 + time * 0.8) * 0.4;
      pos.setY(i, y);
    }
    pos.needsUpdate = true;

    // Gentle parallax toward the pointer.
    pts.rotation.z = state.pointer.x * 0.15;
    pts.rotation.x = -0.9 + state.pointer.y * 0.1;
  });

  return (
    <points ref={pointsRef} rotation={[-0.9, 0, 0]}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.045}
        color="#7c5cff"
        transparent
        opacity={0.9}
        sizeAttenuation
      />
    </points>
  );
}

/** A slowly drifting wireframe icosahedron accent. */
function FloatingShape(props: ThreeElements["group"]) {
  return (
    <group {...props}>
      <Float speed={2} rotationIntensity={1.5} floatIntensity={1.5}>
        <Icosahedron args={[1, 0]}>
          <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.5} />
        </Icosahedron>
      </Float>
    </group>
  );
}

export default function HeroCanvas() {
  return (
    <Canvas
      camera={{ position: [0, 4, 9], fov: 55 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true }}
    >
      <ParticleWave />
      <FloatingShape position={[4, 2, -2]} scale={0.9} />
      <FloatingShape position={[-4.5, 1, -1]} scale={0.6} />
      <fog attach="fog" args={["#05060a", 8, 18]} />
    </Canvas>
  );
}
