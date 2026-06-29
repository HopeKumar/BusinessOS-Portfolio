"use client";

import React from "react";

export const Lighting = () => {
  return (
    <>
      <ambientLight intensity={0.45} />

      {/* Primary Key Light from top-right */}
      <directionalLight
        position={[8, 10, 8]}
        intensity={2.2}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />

      {/* Front camera fill light to keep metals bright silver and visible */}
      <directionalLight
        position={[0, 0, 8]}
        intensity={2.5}
        color="#ffffff"
      />

      {/* Back rim highlight light */}
      <directionalLight
        position={[-8, -6, -4]}
        intensity={1.8}
        color="#ffffff"
      />

      {/* Side fill light */}
      <directionalLight
        position={[-6, 4, 4]}
        intensity={1.5}
        color="#ffffff"
      />
    </>
  );
};
