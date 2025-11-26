"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function ScrollImageSeq() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef(null);

  const frameStart = 3;
  const frameEnd = 102;
  const frameCount = frameEnd - frameStart + 1;

  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let loadedImages = 0;
    const imgs: HTMLImageElement[] = [];

    for (let i = frameStart; i <= frameEnd; i++) {
      const img = new Image();
      img.src = `/signSeq/ezgif-frame-${String(i).padStart(3, "0")}.png`;

      img.onload = () => {
        loadedImages++;
        if (loadedImages === frameCount) setLoaded(true);
      };

      imgs.push(img);
    }

    imagesRef.current = imgs;
  }, []);

  useEffect(() => {
    if (!loaded) return;

    gsap.registerPlugin(ScrollTrigger);

    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;

    const first = imagesRef.current[0];
    canvas.width = first.width;
    canvas.height = first.height;

    const frameObj = { frame: 0 };

    const render = () => {
      const img = imagesRef.current[Math.floor(frameObj.frame)];
      if (!img) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    };

    render();

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 1,
      },
    });
    tl.fromTo(
      canvas,
      { opacity: 0 },
      { opacity: 1, duration: 0.1, ease: "none" }
    );

    tl.to(frameObj, {
      frame: frameCount - 1,
      snap: "frame",
      ease: "none",
      duration: 1,
      onUpdate: render,
    });

    tl.to(
      canvas,
      {
        scale: 0.7,
        duration: 0.4,
        ease: "power1.out",
        transformOrigin: "center center",
      },
      "<"
    );

    tl.to(
      canvas,
      {
        opacity: 0,
        duration: 0.4,
        ease: "power1.out",
      },
      "<"
    );

    return () => ScrollTrigger.getAll().forEach((s) => s.kill());
  }, [loaded]);

  return (
    <div
      ref={containerRef}
      className="h-[300vh] w-full  p-20 md:p-40 flex flex-col justify-center items-center"
    >
      <h1 className=" text-center text-9xl font-bold">
        THERE IS ALWAYS A BIGGER BOWL THAN A FISH I DONT KNOW WHAT THE HELL I AM
        WRITING BUT IT FEELS GOOD LETS SEE HOW IT TURNS OUT TO BE
      </h1>
      <canvas
        ref={canvasRef}
        className="fixed top-1/2 left-1/2 
                   -translate-x-1/2 -translate-y-1/2 
                   w-[1/2] origin-center"
      />
    </div>
  );
}
