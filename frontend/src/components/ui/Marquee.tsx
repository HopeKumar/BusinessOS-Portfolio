"use client";

import React from "react";
import { twMerge } from "tailwind-merge";

interface MarqueeProps {
  className?: string;
  reverse?: boolean;
  pauseOnHover?: boolean;
  children: React.ReactNode;
  duration?: string;
}

export const Marquee = ({
  className,
  reverse = false,
  pauseOnHover = true,
  children,
  duration = "35s",
}: MarqueeProps) => {
  return (
    <div
      className={twMerge(
        "group flex overflow-hidden p-2 [--gap:2.5rem] [gap:var(--gap)] flex-row select-none",
        className
      )}
      style={{
        maskImage: "linear-gradient(to right, transparent, white 20%, white 80%, transparent)",
        WebkitMaskImage: "linear-gradient(to right, transparent, white 20%, white 80%, transparent)",
      }}
    >
      <div
        className={twMerge(
          "flex shrink-0 justify-around [gap:var(--gap)] flex-row",
          reverse ? "animate-[marquee_var(--duration)_linear_infinite_reverse]" : "animate-[marquee_var(--duration)_linear_infinite]",
          pauseOnHover && "group-hover:[animation-play-state:paused]"
        )}
        style={{
          "--duration": duration,
        } as React.CSSProperties}
      >
        {children}
      </div>
      {/* Duplicate children for seamless looping */}
      <div
        aria-hidden="true"
        className={twMerge(
          "flex shrink-0 justify-around [gap:var(--gap)] flex-row",
          reverse ? "animate-[marquee_var(--duration)_linear_infinite_reverse]" : "animate-[marquee_var(--duration)_linear_infinite]",
          pauseOnHover && "group-hover:[animation-play-state:paused]"
        )}
        style={{
          "--duration": duration,
        } as React.CSSProperties}
      >
        {children}
      </div>
    </div>
  );
};
