"use client";

import createGlobe from "cobe";
import { useEffect, useRef } from "react";

export default function HeroShowcase() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerInteracting = useRef<number | null>(null);
  const pointerInteractionMovement = useRef(0);
  const phiOffset = useRef(0);

  // GPU-accelerated WebGL globe via cobe centered around Mumbai
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let phi = 2.85;
    let width = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const onResize = () => {
      if (canvasRef.current) {
        width = canvasRef.current.offsetWidth;
      }
    };
    window.addEventListener("resize", onResize);
    onResize();

    const globe = createGlobe(canvas, {
      devicePixelRatio: dpr,
      width: width * dpr,
      height: width * dpr,
      phi,
      theta: 0.28,
      dark: 1,
      diffuse: 1.4,
      scale: 0.88,
      mapSamples: 9500,
      mapBrightness: 6,
      baseColor: [0.49, 0.4, 0.57],
      markerColor: [0.949, 0.757, 0.306],
      glowColor: [0.35, 0.29, 0.41],
      markers: [
        // Mumbai, India
        { location: [19.076, 72.8777], size: 0.08 },
      ],
      onRender: (state) => {
        if (pointerInteracting.current === null) {
          phi += 0.0035;
        }
        state.phi = phi + phiOffset.current;
        state.width = width * dpr;
        state.height = width * dpr;
      },
    });

    return () => {
      globe.destroy();
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div className="relative flex flex-col items-center justify-center">
      <div className="relative h-[240px] w-[240px] sm:h-[360px] sm:w-[360px] lg:h-[460px] lg:w-[460px]">
        <canvas
          ref={canvasRef}
          onPointerDown={(e) => {
            pointerInteracting.current =
              e.clientX - pointerInteractionMovement.current;
            (e.target as HTMLCanvasElement).style.cursor = "grabbing";
          }}
          onPointerUp={(e) => {
            pointerInteracting.current = null;
            (e.target as HTMLCanvasElement).style.cursor = "grab";
          }}
          onPointerOut={(e) => {
            pointerInteracting.current = null;
            (e.target as HTMLCanvasElement).style.cursor = "grab";
          }}
          onPointerMove={(e) => {
            if (pointerInteracting.current !== null) {
              const delta = e.clientX - pointerInteracting.current;
              pointerInteractionMovement.current = delta;
              phiOffset.current = delta / 140;
            }
          }}
          style={{
            maskImage:
              "radial-gradient(circle closest-side, black 74%, transparent 98%)",
            WebkitMaskImage:
              "radial-gradient(circle closest-side, black 74%, transparent 98%)",
          }}
          className="h-full w-full cursor-grab touch-pan-y"
        />
      </div>

      <div className="mt-1 flex items-center gap-4 text-[11px] tracking-wider text-[#a59daf]">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#f2c14e] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#f2c14e]" />
          </span>
          <span>MUMBAI · 19.07°N 72.87°E</span>
        </div>
      </div>
    </div>
  );
}
