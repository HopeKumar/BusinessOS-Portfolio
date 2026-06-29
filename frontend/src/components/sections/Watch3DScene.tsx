"use client";

import React, { useRef, useState, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Html } from "@react-three/drei";
import * as THREE from "three";

// Gear generator helper
const createGearShape = (innerRadius: number, outerRadius: number, teeth: number) => {
  const shape = new THREE.Shape();
  const step = Math.PI / teeth;
  
  for (let i = 0; i < teeth * 2; i++) {
    const angle = i * step;
    const isOuter = i % 2 === 0;
    const r = isOuter ? outerRadius : innerRadius;
    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r;
    
    if (i === 0) {
      shape.moveTo(x, y);
    } else {
      shape.lineTo(x, y);
    }
  }
  shape.closePath();
  return shape;
};

// Gear component
interface GearProps {
  position: [number, number, number];
  innerRadius: number;
  outerRadius: number;
  teeth: number;
  color: string;
  speed: number;
  label: string;
  onHover: (label: string | null) => void;
  active: boolean;
}

const Gear = ({ position, innerRadius, outerRadius, teeth, color, speed, label, onHover, active }: GearProps) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const shape = useMemo(() => createGearShape(innerRadius, outerRadius, teeth), [innerRadius, outerRadius, teeth]);
  const extrudeSettings = {
    depth: 0.15,
    bevelEnabled: true,
    bevelSegments: 2,
    steps: 1,
    bevelSize: 0.015,
    bevelThickness: 0.015,
  };

  useFrame((state, delta) => {
    if (meshRef.current && active) {
      meshRef.current.rotation.z += speed * delta;
    }
  });

  return (
    <group position={position}>
      <mesh
        ref={meshRef}
        onPointerOver={(e) => {
          e.stopPropagation();
          onHover(label);
        }}
        onPointerOut={() => onHover(null)}
        castShadow
        receiveShadow
      >
        <extrudeGeometry args={[shape, extrudeSettings]} />
        <meshStandardMaterial
          color={color}
          roughness={0.2}
          metalness={0.9}
        />
      </mesh>
    </group>
  );
};

// Scene composition
interface SceneProps {
  scrollProgress: number;
  mouse: { x: number; y: number };
}

const WatchScene = ({ scrollProgress, mouse }: SceneProps) => {
  const groupRef = useRef<THREE.Group>(null);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  // Parallax spring mouse movements
  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, mouse.x * 0.12, 0.05);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -mouse.y * 0.12, 0.05);
      
      // Camera zoom/depth control based on scroll progress
      const targetZ = THREE.MathUtils.lerp(5.5, 3.2, scrollProgress);
      groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, targetZ - 5.5, 0.05);
      groupRef.current.rotation.y += scrollProgress * 0.5 * 0.01;
    }
  });

  // Gear properties mapped to business modules
  const gearsConfig = [
    { id: "crm", position: [-1.4, 0.8, 0] as [number, number, number], inner: 0.5, outer: 0.65, teeth: 18, color: "#E5A158", speed: 0.5, label: "CRM Pipeline Module" },
    { id: "website", position: [0.2, 1.2, 0.1] as [number, number, number], inner: 0.4, outer: 0.52, teeth: 14, color: "#9EA7B3", speed: -0.64, label: "Website Conversion Engine" },
    { id: "database", position: [1.2, -0.4, -0.1] as [number, number, number], inner: 0.6, outer: 0.78, teeth: 22, color: "#3B82F6", speed: 0.41, label: "Relational Database Core" },
    { id: "ai", position: [-0.6, -1.0, 0.05] as [number, number, number], inner: 0.45, outer: 0.58, teeth: 16, color: "#E5A158", speed: -0.56, label: "AI Cognitive Classifier" },
    { id: "payments", position: [1.0, 1.0, -0.05] as [number, number, number], inner: 0.3, outer: 0.42, teeth: 12, color: "#9EA7B3", speed: 0.75, label: "Automated Payments Ledger" },
  ];

  return (
    <group ref={groupRef}>
      {/* Central Core Chassis Ring */}
      <mesh castShadow receiveShadow position={[0, 0, -0.2]}>
        <ringGeometry args={[1.8, 2.0, 48]} />
        <meshStandardMaterial color="#2A313C" roughness={0.3} metalness={0.8} />
      </mesh>

      {/* Main Tourbillon Center Bezel */}
      <mesh castShadow receiveShadow position={[0, 0, -0.1]}>
        <torusGeometry args={[0.7, 0.08, 16, 100]} />
        <meshStandardMaterial color="#E5A158" roughness={0.15} metalness={0.95} />
      </mesh>

      {/* Procedural Gears */}
      {gearsConfig.map((g, idx) => {
        // Sequentially activate gears based on scroll progress threshold
        const threshold = (idx + 1) / (gearsConfig.length + 1);
        const isActive = scrollProgress >= threshold || scrollProgress > 0.05;
        return (
          <Gear
            key={g.id}
            position={g.position}
            innerRadius={g.inner}
            outerRadius={g.outer}
            teeth={g.teeth}
            color={isActive ? g.color : "#1B2028"}
            speed={g.speed}
            label={g.label}
            onHover={setHoveredNode}
            active={isActive}
          />
        );
      })}

      {/* Rotating Escapement Pointer */}
      <group position={[0, 0, 0.1]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.08, 1.2, 0.08]} />
          <meshStandardMaterial color="#E5A158" roughness={0.1} metalness={0.9} />
        </mesh>
      </group>

      {/* Interactive Tooltip Overlay */}
      {hoveredNode && (
        <Html position={[0, 0, 0.8]} center>
          <div className="bg-surface/90 border border-copper px-4 py-2 rounded-md font-mono text-[10px] uppercase tracking-wider text-copper backdrop-blur-md shadow-lg pointer-events-none whitespace-nowrap">
            {hoveredNode}
          </div>
        </Html>
      )}
    </group>
  );
};

// Canvas wrapper
export default function Watch3DScene({ scrollProgress, mouse }: SceneProps) {
  return (
    <Canvas
      shadows
      camera={{ position: [0, 0, 5], fov: 35 }}
      style={{ width: "100%", height: "100%" }}
    >
      <ambientLight intensity={0.4} />
      
      {/* Luxury lighting - Rim & Directional highlights */}
      <directionalLight
        position={[5, 5, 5]}
        intensity={1.2}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <pointLight position={[-5, 3, -2]} intensity={0.8} color="#3B82F6" />
      <pointLight position={[5, -3, 2]} intensity={0.6} color="#E5A158" />

      <WatchScene scrollProgress={scrollProgress} mouse={mouse} />
      <OrbitControls enableZoom={false} enablePan={false} />
    </Canvas>
  );
}
