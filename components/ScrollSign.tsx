"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function ScrollImageSeq() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef(null);

  const frameCount = 102;
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let loadedImages = 0;
    const imgs: HTMLImageElement[] = [];

    for (let i = 1; i <= frameCount; i++) {
      const img = new Image();
      img.src = `/signSeq/ezgif-frame-${String(i).padStart(3, "0")}.png`;

      img.onload = () => {
        loadedImages++;
        if (loadedImages === frameCount) {
          setLoaded(true);
        }
      };

      imgs.push(img);
    }

    imagesRef.current = imgs;
  }, []);

  // Scroll animation
  useEffect(() => {
    if (!loaded) return;

    gsap.registerPlugin(ScrollTrigger);

    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;

    // 💡 Auto-match your image size
    const firstImage = imagesRef.current[0];
    canvas.width = firstImage.width;
    canvas.height = firstImage.height;

    const frameObj = { currentFrame: 0 };

    const render = () => {
      const frame = Math.floor(frameObj.currentFrame);
      const img = imagesRef.current[frame];
      if (!img) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    };

    render();

    gsap.to(frameObj, {
      currentFrame: frameCount - 1,
      snap: "currentFrame",
      ease: "none",
      onUpdate: render,
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 1,
        markers: true,
      },
    });

    return () => ScrollTrigger.getAll().forEach((st) => st.kill());
  }, [loaded]);

  return (
    <div ref={containerRef} className="h-[300vh] w-full">
      <canvas
        ref={canvasRef}
        className="fixed top-1/2 left-1/2 
                   -translate-x-1/2 -translate-y-1/2 
                   w-[600px]"
      />
    </div>
  );
}
