"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface InteractionProps {
  mouse: { x: number; y: number };
  groupRef: React.RefObject<THREE.Group | null>;
}

export const InteractionController = ({ mouse, groupRef }: InteractionProps) => {
  useFrame((state) => {
    // 1. Curated Camera Parallax & Breathing (No free OrbitControls)
    // South-East/North-West default coordinates modulated by mouse values
    const time = state.clock.getElapsedTime();
    const cameraFloatX = Math.sin(time * 0.5) * 0.06;
    const cameraFloatY = Math.cos(time * 0.4) * 0.06;

    const targetCamX = -1.6 + (mouse.x * 0.38) + cameraFloatX;
    const targetCamY = 1.0 - (mouse.y * 0.38) + cameraFloatY;

    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetCamX, 0.05);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetCamY, 0.05);
    state.camera.lookAt(0.2, 0.1, 0);

    // 2. Subtle gimbal tilt of the master gear system
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        mouse.x * 0.1,
        0.05
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -mouse.y * 0.1,
        0.05
      );
    }
  });

  return null;
};
