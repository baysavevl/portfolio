"use client";

import Image from "next/image";
import {useRef, useState, type PointerEvent} from "react";

interface PortraitProps {
  alt: string;
  caption: string;
  /** Real photo at public/portrait.png (swap the path to change it). */
  src?: string;
}

/** Max tilt in degrees for the pointer-parallax effect. */
const MAX_TILT = 7;

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Hero portrait — brought to life. A monogram sits underneath as a graceful
 * fallback; the real photo (next/image, optimized + priority for LCP) fades in
 * on top once loaded. A breathing aurora glow and a subtle pointer-parallax
 * tilt make it feel alive, and everything collapses to a calm static portrait
 * under `prefers-reduced-motion`.
 */
export function Portrait({alt, caption, src = "/portrait.png"}: PortraitProps) {
  const [loaded, setLoaded] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const frame = frameRef.current;
    if (!frame || prefersReducedMotion()) return;
    const rect = frame.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    frame.style.setProperty("--ry", `${(px * MAX_TILT).toFixed(2)}deg`);
    frame.style.setProperty("--rx", `${(-py * MAX_TILT).toFixed(2)}deg`);
  }

  function resetTilt() {
    const frame = frameRef.current;
    if (!frame) return;
    frame.style.setProperty("--ry", "0deg");
    frame.style.setProperty("--rx", "0deg");
  }

  return (
    <figure className="lp-portrait">
      <div className="lp-portrait__stage">
        <span className="lp-portrait__aura" aria-hidden="true" />
        <div
          ref={frameRef}
          className="lp-portrait__frame"
          onPointerMove={handlePointerMove}
          onPointerLeave={resetTilt}
        >
          <div
            className="lp-portrait__placeholder"
            role="img"
            aria-label={alt}
            aria-hidden={loaded}
          >
            <span className="lp-portrait__monogram" aria-hidden="true">
              VL
            </span>
          </div>
          <Image
            className="lp-portrait__img"
            src={src}
            alt={loaded ? alt : ""}
            fill
            priority
            sizes="(max-width: 640px) 80vw, 352px"
            data-loaded={loaded}
            onLoad={() => setLoaded(true)}
          />
          <span className="lp-portrait__dot" aria-hidden="true" />
        </div>
      </div>
      <figcaption className="lp-portrait__caption">{caption}</figcaption>
    </figure>
  );
}
