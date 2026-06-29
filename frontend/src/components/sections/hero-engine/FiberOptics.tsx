"use client";

import React, { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface OpticsProps {
  startupPhase: number;
  globalSpeedRef: React.MutableRefObject<number>;
}

export const FiberOptics = ({ startupPhase, globalSpeedRef }: OpticsProps) => {
  const pointsRef = useRef<THREE.Points>(null);
  const particleCount = 280;

  // Generate initial particle positions along a spherical spiral
  const [positions, initialAngles] = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    const angles = new Float32Array(particleCount);
    
    for (let i = 0; i < particleCount; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 0.5 + Math.random() * 1.4;

      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
      
      angles[i] = theta;
    }
    return [pos, angles];
  }, []);

  useFrame((state, delta) => {
    if (pointsRef.current) {
      const speed = globalSpeedRef.current;
      const targetScale = startupPhase < 4 ? 0.01 : 1.0;
      pointsRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.05);

      // 1. Particle cloud rotates faster relative to gear friction speeds
      pointsRef.current.rotation.z += 0.08 * speed * delta;
      pointsRef.current.rotation.y += 0.03 * speed * delta;

      const positionsAttr = pointsRef.current.geometry.attributes.position as THREE.BufferAttribute;
      const time = state.clock.getElapsedTime();

      // 2. Animate friction particle offsets
      for (let i = 0; i < particleCount; i++) {
        const index = i * 3;
        
        // Push particles outward slightly when speed is high (friction expansion)
        const expansionFactor = 1.0 + (speed - 1.0) * 0.12;
        const radiusOffset = (1.0 + Math.sin(time * 1.5 + i) * 0.08) * expansionFactor;
        const currentRadius = Math.sqrt(
          positions[index] ** 2 + 
          positions[index + 1] ** 2 + 
          positions[index + 2] ** 2
        );
        
        const scale = (currentRadius * radiusOffset) / currentRadius;
        
        positionsAttr.setXYZ(
          i,
          positions[index] * scale,
          positions[index + 1] * scale,
          positions[index + 2] * scale
        );
      }
      positionsAttr.needsUpdate = true;

      // 3. Brighten and expand particles dynamically during friction swiping
      if (pointsRef.current.material) {
        const mat = pointsRef.current.material as THREE.PointsMaterial;
        const targetSize = 0.06 * (1.0 + (speed - 1.0) * 0.4);
        const targetOpacity = 0.6 * (1.0 + (speed - 1.0) * 0.5);
        
        mat.size = THREE.MathUtils.lerp(mat.size, targetSize, 0.08);
        mat.opacity = THREE.MathUtils.lerp(mat.opacity, targetOpacity, 0.08);
      }
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#E5A158" // Gold/Copper friction sparks color
        size={0.06}
        sizeAttenuation={true}
        transparent={true}
        opacity={startupPhase < 4 ? 0.05 : 0.6}
        depthWrite={false} // Disable depth write to bypass rendering overlap issues
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};
