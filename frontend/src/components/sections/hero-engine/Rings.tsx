"use client";

import React, { useRef, useState, useMemo, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

// Procedural Carbon Fiber texture generator
const createCarbonFiberTexture = () => {
  if (typeof window === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#161920";
    ctx.fillRect(0, 0, 64, 64);
    ctx.fillStyle = "#222530";
    for (let x = 0; x < 64; x += 4) {
      for (let y = 0; y < 64; y += 4) {
        if ((x + y) % 8 === 0) {
          ctx.fillRect(x, y, 2, 2);
        }
      }
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(8, 8);
  return texture;
};

const createLuxuryGearGeometry = (
  innerR: number,
  outerR: number,
  teeth: number,
  spokesCount: number,
  thickness: number
) => {
  const shape = new THREE.Shape();
  const segmentAngle = (Math.PI * 2) / teeth;

  for (let i = 0; i < teeth; i++) {
    const angle = i * segmentAngle;
    shape.lineTo(Math.cos(angle - segmentAngle / 3) * innerR, Math.sin(angle - segmentAngle / 3) * innerR);
    shape.lineTo(Math.cos(angle - segmentAngle / 6) * outerR, Math.sin(angle - segmentAngle / 6) * outerR);
    shape.lineTo(Math.cos(angle + segmentAngle / 6) * outerR, Math.sin(angle + segmentAngle / 6) * outerR);
    shape.lineTo(Math.cos(angle + segmentAngle / 3) * innerR, Math.sin(angle + segmentAngle / 3) * innerR);
  }
  shape.closePath();

  const centerHoleRadius = innerR * 0.55;
  const spokeWidthAngle = 0.14;

  if (spokesCount > 0) {
    for (let s = 0; s < spokesCount; s++) {
      const spokeAngle = (s / spokesCount) * Math.PI * 2;
      const cutout = new THREE.Path();
      
      const startA = spokeAngle + spokeWidthAngle;
      const endA = spokeAngle + (Math.PI * 2 / spokesCount) - spokeWidthAngle;
      
      const innerM = centerHoleRadius * 1.25;
      const outerM = innerR * 0.92;

      cutout.lineTo(Math.cos(startA) * innerM, Math.sin(startA) * innerM);
      cutout.lineTo(Math.cos(endA) * innerM, Math.sin(endA) * innerM);
      cutout.lineTo(Math.cos(endA) * outerM, Math.sin(endA) * outerM);
      cutout.lineTo(Math.cos(startA) * outerM, Math.sin(startA) * outerM);
      cutout.closePath();
      shape.holes.push(cutout);
    }
  }

  const centerAxleHole = new THREE.Path();
  centerAxleHole.absarc(0, 0, centerHoleRadius * 0.4, 0, Math.PI * 2, true);
  shape.holes.push(centerAxleHole);

  return new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelSegments: 4,
    steps: 1,
    bevelSize: 0.015,
    bevelThickness: 0.015,
  });
};

const GearBolt = ({ radius, angle }: { radius: number; angle: number }) => {
  const x = Math.cos(angle) * radius;
  const y = Math.sin(angle) * radius;

  return (
    <group position={[x, y, 0.06]}>
      <mesh castShadow>
        <cylinderGeometry args={[0.02, 0.02, 0.025, 8]} />
        <meshStandardMaterial color="#888888" roughness={0.2} metalness={0.9} />
      </mesh>
      <mesh position={[0, 0.013, 0]}>
        <boxGeometry args={[0.035, 0.008, 0.006]} />
        <meshStandardMaterial color="#111111" roughness={0.6} />
      </mesh>
    </group>
  );
};

interface GearProps {
  id: number;
  innerR: number;
  outerR: number;
  teeth: number;
  spokes: number;
  thickness: number;
  position: [number, number, number];
  speed: number;
  label: string;
  onHover: (label: string | null) => void;
  startupPhase: number;
  selected: boolean;
  onSelect: (id: number) => void;
  onSpin: (velocity: number) => void;
  globalSpeedRef: React.MutableRefObject<number>;
  isBackground?: boolean;
  carbonFiberTex: THREE.Texture | null;
}

const MachinedGear = ({
  id,
  innerR,
  outerR,
  teeth,
  spokes,
  thickness,
  position,
  speed,
  label,
  onHover,
  startupPhase,
  selected,
  onSelect,
  onSpin,
  globalSpeedRef,
  isBackground = false,
  carbonFiberTex,
}: GearProps) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  
  const gearGeo = useMemo(() => createLuxuryGearGeometry(innerR, outerR, teeth, spokes, thickness), [innerR, outerR, teeth, spokes, thickness]);

  useFrame((state, delta) => {
    if (meshRef.current) {
      const targetSpeed = speed * globalSpeedRef.current;
      meshRef.current.rotation.z += targetSpeed * delta;
      
      const baseScale = startupPhase < 3 ? 0.01 : 1.0;
      const targetScale = hovered ? baseScale * 1.05 : baseScale;
      meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.08);
    }
  });

  const bolts = useMemo(() => {
    if (spokes <= 0 || isBackground) return [];
    const arr = [];
    const radius = (innerR + (innerR * 0.25)) * 0.55;
    for (let i = 0; i < spokes; i++) {
      arr.push({ radius, angle: (i / spokes) * Math.PI * 2 });
    }
    return arr;
  }, [spokes, innerR, isBackground]);

  return (
    <group position={position}>
      <mesh
        ref={meshRef}
        geometry={gearGeo}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          onHover(label);
        }}
        onPointerOut={() => {
          setHovered(false);
          onHover(null);
        }}
        onPointerMove={(e) => {
          if (hovered) {
            e.stopPropagation();
            const velocity = Math.sqrt(e.movementX ** 2 + e.movementY ** 2);
            if (velocity > 0) {
              onSpin(velocity * 0.04);
            }
          }
        }}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(id);
        }}
        castShadow
        receiveShadow
      >
        <meshPhysicalMaterial
          color={selected ? "#E5A158" : (hovered ? "#FFFFFF" : (isBackground ? "#2C313C" : "#E5E7EB"))}
          roughness={isBackground ? 0.45 : 0.16}
          metalness={isBackground ? 0.7 : 0.88}
          clearcoat={isBackground ? 0.05 : 0.6}
          clearcoatRoughness={0.1}
          bumpMap={isBackground && carbonFiberTex ? carbonFiberTex : null}
          bumpScale={0.03}
          emissive={selected ? "#E5A158" : (hovered ? "#FFFFFF" : "#000000")}
          emissiveIntensity={selected ? 0.8 : (hovered ? 0.25 : 0)}
        />
        
        {bolts.map((b, idx) => (
          <GearBolt key={idx} radius={b.radius} angle={b.angle} />
        ))}
      </mesh>
    </group>
  );
};

interface RingsGroupProps {
  onHover: (label: string | null) => void;
  startupPhase: number;
  globalSpeedRef: React.MutableRefObject<number>;
}

export const Rings = ({ onHover, startupPhase, globalSpeedRef }: RingsGroupProps) => {
  const [selectedGearId, setSelectedGearId] = useState<number | null>(null);
  const [carbonFiberTex, setCarbonFiberTex] = useState<THREE.Texture | null>(null);

  useEffect(() => {
    const tex = createCarbonFiberTexture();
    if (tex) setCarbonFiberTex(tex);
  }, []);

  const handleSelect = (id: number) => {
    setSelectedGearId(selectedGearId === id ? null : id);
  };

  const handleSpin = (velocity: number) => {
    globalSpeedRef.current = Math.min(globalSpeedRef.current + velocity, 12.0);
  };

  const foregroundGears = [
    { id: 1, innerR: 0.88, outerR: 1.1, teeth: 32, spokes: 4, thickness: 0.12, position: [0.3, 0.1, 0] as [number, number, number], speed: 0.06, label: "Core BusinessOS Processor" },
    { id: 2, innerR: 0.62, outerR: 0.75, teeth: 22, spokes: 4, thickness: 0.1, position: [-1.1, -0.6, 0.02] as [number, number, number], speed: -0.087, label: "Workflows Automation Hub" },
    { id: 3, innerR: 0.32, outerR: 0.4, teeth: 12, spokes: 3, thickness: 0.08, position: [-1.9, 0.1, -0.02] as [number, number, number], speed: 0.16, label: "API Sync Gateway" },
    { id: 4, innerR: 0.72, outerR: 0.9, teeth: 26, spokes: 4, thickness: 0.1, position: [-0.4, 1.2, 0.04] as [number, number, number], speed: -0.074, label: "AI Cognitive Parser Core" },
    { id: 5, innerR: 0.19, outerR: 0.25, teeth: 8, spokes: 0, thickness: 0.06, position: [0.65, 1.45, -0.05] as [number, number, number], speed: 0.24, label: "High-Freq Escapement Gear" },
    { id: 6, innerR: 0.56, outerR: 0.7, teeth: 20, spokes: 4, thickness: 0.09, position: [1.6, -0.3, 0] as [number, number, number], speed: 0.096, label: "Database Relational Core" },
    { id: 7, innerR: 0.28, outerR: 0.36, teeth: 10, spokes: 0, thickness: 0.07, position: [2.35, -0.85, 0.02] as [number, number, number], speed: -0.192, label: "Database Indexing Gate" },
    { id: 8, innerR: 0.66, outerR: 0.8, teeth: 24, spokes: 4, thickness: 0.08, position: [0.1, -1.1, -0.04] as [number, number, number], speed: -0.08, label: "Task Scheduler Core" },
    { id: 9, innerR: 0.46, outerR: 0.58, teeth: 16, spokes: 3, thickness: 0.08, position: [1.1, -1.3, 0.05] as [number, number, number], speed: 0.12, label: "CRM Engagement Router" },
    { id: 10, innerR: 0.17, outerR: 0.22, teeth: 8, spokes: 0, thickness: 0.06, position: [-2.45, 0.55, 0.05] as [number, number, number], speed: -0.24, label: "Sub-API Triage Gate" },
    { id: 11, innerR: 0.36, outerR: 0.45, teeth: 12, spokes: 3, thickness: 0.07, position: [-1.45, -1.4, 0.02] as [number, number, number], speed: 0.16, label: "Auxiliary Drive Cog" },
  ];

  const backgroundGears = [
    { id: 101, innerR: 0.88, outerR: 1.1, teeth: 32, spokes: 4, thickness: 0.12, position: [0.3, 0.1, -0.25] as [number, number, number], speed: -0.06, label: "Power Reserve backing" },
    { id: 102, innerR: 0.62, outerR: 0.75, teeth: 22, spokes: 4, thickness: 0.1, position: [-1.1, -0.6, -0.25] as [number, number, number], speed: 0.087, label: "Automation backing" },
    { id: 103, innerR: 0.56, outerR: 0.7, teeth: 20, spokes: 4, thickness: 0.09, position: [1.6, -0.3, -0.25] as [number, number, number], speed: -0.096, label: "Database backing" },
  ];

  return (
    <group scale={[0.75, 0.75, 0.75]}>
      {backgroundGears.map((bg) => (
        <MachinedGear
          key={bg.id}
          id={bg.id}
          innerR={bg.innerR}
          outerR={bg.outerR}
          teeth={bg.teeth}
          spokes={bg.spokes}
          thickness={bg.thickness}
          position={bg.position}
          speed={bg.speed}
          label={bg.label}
          onHover={onHover}
          startupPhase={startupPhase}
          selected={selectedGearId === bg.id}
          onSelect={handleSelect}
          onSpin={handleSpin}
          globalSpeedRef={globalSpeedRef}
          isBackground={true}
          carbonFiberTex={carbonFiberTex}
        />
      ))}

      {foregroundGears.map((g) => (
        <MachinedGear
          key={g.id}
          id={g.id}
          innerR={g.innerR}
          outerR={g.outerR}
          teeth={g.teeth}
          spokes={g.spokes}
          thickness={g.thickness}
          position={g.position}
          speed={g.speed}
          label={g.label}
          onHover={onHover}
          startupPhase={startupPhase}
          selected={selectedGearId === g.id}
          onSelect={handleSelect}
          onSpin={handleSpin}
          globalSpeedRef={globalSpeedRef}
          carbonFiberTex={carbonFiberTex}
        />
      ))}
    </group>
  );
};
