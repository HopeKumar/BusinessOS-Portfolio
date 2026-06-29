"use client";

import React, { useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { Rings } from "./Rings";
import { FiberOptics } from "./FiberOptics";
import { Lighting } from "./Lighting";
import { InteractionController } from "./InteractionController";

// YouTube Iframe Player Controller
let ytPlayer: any = null;

const initYouTubeAPI = (onReady: () => void) => {
  if ((window as any).YT) {
    onReady();
    return;
  }
  // Load YouTube Player script dynamically
  const tag = document.createElement("script");
  tag.src = "https://www.youtube.com/iframe_api";
  const firstScriptTag = document.getElementsByTagName("script")[0];
  firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag);

  (window as any).onYouTubeIframeAPIReady = () => {
    onReady();
  };
};

// Speed decay and YouTube audio volume/rate modulator
const SpeedController = ({
  globalSpeedRef,
}: {
  globalSpeedRef: React.MutableRefObject<number>;
}) => {
  useFrame((state, delta) => {
    if (globalSpeedRef.current) {
      globalSpeedRef.current = THREE.MathUtils.lerp(globalSpeedRef.current, 1.0, 0.025);
      
      // Sync YouTube playback rate and volume with gear spinning velocity
      if (ytPlayer && typeof ytPlayer.setPlaybackRate === "function") {
        const speed = globalSpeedRef.current;
        
        // Modulate rate from 1.0 up to 1.8 based on rotation velocity
        const targetRate = 1.0 + Math.min((speed - 1.0) * 0.25, 0.8);
        ytPlayer.setPlaybackRate(targetRate);

        // Lower volume significantly as requested (value between 1 and 100)
        const targetVol = speed > 1.05 ? Math.min(6 + (speed - 1.0) * 8, 25) : 3;
        ytPlayer.setVolume(targetVol);
      }
    }
  });
  return null;
};

interface EngineProps {
  scrollProgress: number;
  mouse: { x: number; y: number };
}

export default function HeroEngine({ scrollProgress, mouse }: EngineProps) {
  const masterGroupRef = useRef<THREE.Group>(null);
  const [hoveredLabel, setHoveredLabel] = useState<string | null>(null);
  const [startupPhase, setStartupPhase] = useState(0);
  const globalSpeedRef = useRef(1.0);
  const [apiReady, setApiReady] = useState(false);

  // Initialize YouTube Iframe Player
  useEffect(() => {
    initYouTubeAPI(() => {
      setApiReady(true);
      // Create hidden player div
      ytPlayer = new (window as any).YT.Player("yt-audio-player", {
        height: "0",
        width: "0",
        videoId: "Z5zVGl5cfLo",
        playerVars: {
          autoplay: 0,
          controls: 0,
          loop: 1,
          playlist: "Z5zVGl5cfLo", // Loop requires playlist to repeat correctly
          mute: 0,
        },
        events: {
          onReady: (event: any) => {
            event.target.setVolume(3); // Start with very soft volume
          },
        },
      });
    });
  }, []);

  const handleInteraction = () => {
    // Unmute / play on first user interaction gesture to satisfy browser policies
    if (ytPlayer && typeof ytPlayer.playVideo === "function") {
      ytPlayer.playVideo();
    }
  };

  useEffect(() => {
    const phases = [600, 800, 800, 800, 1000];
    let idx = 0;

    const executePhase = () => {
      if (idx < phases.length) {
        setTimeout(() => {
          idx++;
          setStartupPhase(idx);
          executePhase();
        }, phases[idx]);
      }
    };
    executePhase();
  }, []);

  return (
    <div
      className="w-full h-full relative"
      onPointerDown={handleInteraction}
      onPointerMove={handleInteraction}
    >
      {/* Hidden YouTube Iframe Container */}
      <div id="yt-audio-player" style={{ display: "none" }} />

      <Canvas
        shadows
        camera={{ position: [-1.6, 1.0, 3.8], fov: 38 }}
        gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping }}
        style={{ width: "100%", height: "100%" }}
      >
        <Lighting />

        {/* Dynamic speed decay controller */}
        <SpeedController globalSpeedRef={globalSpeedRef} />

        {/* Parallax mouse tracker */}
        <InteractionController mouse={mouse} groupRef={masterGroupRef} />

        {/* Assembled Core */}
        {startupPhase > 0 && (
          <group ref={masterGroupRef}>
            
            {/* Glowing particle friction sparks */}
            <FiberOptics
              startupPhase={startupPhase}
              globalSpeedRef={globalSpeedRef}
            />

            {/* Silver interlocking gears */}
            <Rings
              onHover={setHoveredLabel}
              startupPhase={startupPhase}
              globalSpeedRef={globalSpeedRef}
            />

          </group>
        )}

        <OrbitControls enableZoom={false} enablePan={false} />
      </Canvas>

      {/* Hover Tooltip Overlay */}
      {hoveredLabel && (
        <div className="absolute top-6 left-1/2 -translate-x-1/2 z-20 bg-surface/95 border border-copper px-4 py-2 rounded-md font-mono text-[9px] uppercase tracking-wider text-copper backdrop-blur-md shadow-lg pointer-events-none whitespace-nowrap">
          {hoveredLabel}
        </div>
      )}
    </div>
  );
}
