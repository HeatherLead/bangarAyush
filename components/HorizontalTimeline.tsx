"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EVENTS } from "@/store/Data";
import Image from "next/image";
import { Calendar } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function HorizontalTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const items = itemsRef.current;

    // Horizontal Scroll Logic
    gsap.to(items, {
      xPercent: -100 * (items.length - 1),
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        pin: true,
        scrub: 1,
        end: () => `+=${containerRef.current!.offsetWidth}`,
      },
    });

    // Fade + Scale Active Center Item
    items.forEach((item, i) => {
      ScrollTrigger.create({
        trigger: item,
        start: "center center",
        end: "center center",
        scrub: true,
        onUpdate: (self) => {
          const progress = 1 - Math.abs(self.progress - 0.5) * 2; // 1 at center, 0 at edges
          gsap.to(item, {
            scale: 0.8 + progress * 0.3,
            opacity: 0.3 + progress * 0.7,
            duration: 0.2,
          });
        },
      });
    });
  }, []);

  return (
    <div className="overflow-hidden w-screen h-screen">
      <div ref={containerRef} className="flex h-full gap-40 px-[30vw] relative">
        {EVENTS.map((event, i) => (
          <div
            key={i}
            ref={(el) => (itemsRef.current[i] = el!)}
            className={`
              flex flex-col items-center justify-center
              w-[350px] shrink-0 transition-all
              ${i % 2 === 0 ? "mt-20" : "mb-20"}  // alternate layout
            `}
          >
            {/* IMAGE */}
            <div className="w-[300px] h-[200px] bg-gray-300 relative">
              <Image
                src="/profile.jpg"
                alt="event-img"
                fill
                className="object-cover"
              />
            </div>

            {/* YEAR */}
            <div className="flex items-center gap-2 mt-4 text-xl font-semibold">
              <Calendar size={20} />
              <span>{event.year}</span>
            </div>

            {/* TITLE */}
            <p className="mt-2 text-2xl font-bold text-center max-w-[300px]">
              {event.title}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
