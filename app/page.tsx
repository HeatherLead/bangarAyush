"use client";
import HeroShowcase from "@/components/HeroShowcase";
import ProjectCupboard from "@/components/ProjectCupboard";
import Socials from "@/components/Socials";
import { EVENTS } from "@/store/Data";
import { ReactLenis, useLenis } from "lenis/react";
import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Event } from "@/store/Data";
import ScrollSign from "@/components/ScrollSign";
gsap.registerPlugin(ScrollTrigger);

const MOBILE_COLLAGE_LAYOUT = [
  { wrap: "self-start ml-[18%] w-[38%] max-w-[150px]", ratio: "aspect-square" },
  { wrap: "self-end mr-2 w-[30%] max-w-[120px] -mt-1", ratio: "aspect-square" },
  { wrap: "self-start w-[46%] max-w-[180px] -mt-3", ratio: "aspect-[4/3]" },
  { wrap: "self-end mr-2 w-[38%] max-w-[150px] mt-2", ratio: "aspect-square" },
  { wrap: "self-start ml-[10%] w-[35%] max-w-[140px] -mt-2", ratio: "aspect-square" },
];

export default function Home() {
  const lenis = useLenis();
  const pinRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      const sections = gsap.utils.toArray<HTMLDivElement>("section", scrollRef.current);

      gsap.to(sections, {
        xPercent: -100 * (sections.length - 1),
        ease: "none",
        scrollTrigger: {
          trigger: pinRef.current,
          pin: true,
          scrub: 1,
          end: () => "+=" + scrollRef.current!.offsetWidth,
        },
      });
    });

    return () => mm.revert();
  }, []);

  useEffect(() => {
    if (!lenis) return;

    const update = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(update);
    };
  }, [lenis]);

  return (
    <div className="overflow-x-clip bg-[#2b282e] text-[#edeaf2]">
      <ReactLenis root />
      <ScrollSign>
        <div className="h-full w-full flex flex-col lg:flex-row justify-center lg:justify-evenly items-center gap-5 sm:gap-8 lg:gap-10 px-5 pt-8 pb-20 sm:px-8 sm:py-12 md:p-20 md:pl-28">
          <div className="flex gap-3 sm:gap-5 flex-col justify-center items-start w-full max-w-2xl lg:w-auto">
            <h1 className="text-5xl sm:text-7xl md:text-8xl xl:text-9xl font-bold leading-[0.98]">
              <span className="text-[#6b587b] drop-shadow-[0_2px_24px_rgba(107,88,123,0.35)]">
                AYUSH
              </span>{" "}
              BANGAR
            </h1>
            <h1 className="text-sm sm:text-lg text-[#a59daf]">
              Software Engineer based in Mumbai, India
            </h1>
          </div>

          <HeroShowcase />
        </div>
      </ScrollSign>

      <div id="experiences" className="relative overflow-hidden bg-[#221f25] text-[#edeaf2] border-y border-[#6b587b]/25">
        {/* Mobile: Staggered editorial collage inspired by landonorris.com */}
        <div className="relative px-4 py-14 md:hidden">
          <svg
            aria-hidden="true"
            viewBox="0 0 390 920"
            fill="none"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-30"
            preserveAspectRatio="none"
          >
            <path
              d="M-40 120 C 120 40, 260 220, 430 140 M-30 380 C 150 310, 210 520, 420 440 M-20 660 C 140 580, 280 740, 420 650"
              stroke="#6b587b"
              strokeWidth="1.2"
            />
            <path
              d="M320 -20 C 210 180, 410 340, 170 520 C 40 620, 260 790, 90 950"
              stroke="#9e8bb0"
              strokeWidth="1"
              strokeOpacity="0.55"
            />
          </svg>

          <h1 className="relative z-10 mb-10 text-left text-3xl sm:text-4xl font-bold tracking-tight">
            MY <span className="text-[#6b587b]">EXPERIENCES</span>
          </h1>

          <div className="relative z-10 flex flex-col gap-3">
            {EVENTS.map((event, idx) => {
              const slot = MOBILE_COLLAGE_LAYOUT[idx % MOBILE_COLLAGE_LAYOUT.length];
              return (
                <div key={event.title} className={`flex flex-col ${slot.wrap}`}>
                  <p className="mb-1 text-[9px] font-semibold uppercase leading-tight tracking-[0.09em] text-[#c7b8d6]">
                    {event.title},{" "}
                    <span className="text-[#f2c14e]">{event.year}</span>
                  </p>
                  <img
                    src={event.img}
                    alt={event.title}
                    className={`w-full ${slot.ratio} rounded-sm object-cover border border-[#6b587b]/30 shadow-xl shadow-black/50`}
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* Desktop: Horizontal GSAP ScrollTrigger showcase */}
        <div ref={pinRef} className="relative hidden md:block h-screen w-full overflow-hidden">
          <h1 className="pointer-events-none absolute top-8 left-10 z-20 text-left text-5xl md:text-6xl xl:text-7xl font-bold">
            MY <span className="text-[#6b587b]">EXPERIENCES</span>
          </h1>

          <div ref={scrollRef} className="flex w-fit">
            <section className="h-screen w-screen relative">
              <div className="absolute bottom-1/6 left-[10%] lg:left-[15%]">
                <Card event={EVENTS[0]} />
              </div>

              <div className="absolute top-[20%] right-[10%] lg:right-[15%]">
                <Card event={EVENTS[1]} />
              </div>
            </section>

            <section className="h-screen w-screen relative">
              <div className="absolute bottom-1/6 left-[10%] lg:left-[15%]">
                <Card event={EVENTS[2]} />
              </div>

              <div className="absolute top-[20%] right-[10%] lg:right-[15%]">
                <Card event={EVENTS[3]} />
              </div>
            </section>

            <section className="h-screen w-screen relative">
              <div className="absolute bottom-1/6 left-[10%] lg:left-[15%]">
                <Card event={EVENTS[4]} />
              </div>

              {EVENTS[5] && (
                <div className="absolute top-[20%] right-[10%] lg:right-[15%]">
                  <Card event={EVENTS[5]} />
                </div>
              )}
            </section>
          </div>
        </div>
      </div>

      <div
        id="projects"
        className="relative min-h-screen lg:h-screen w-full overflow-hidden bg-[#2b282e]"
      >
        <ProjectCupboard />
      </div>

      <div
        id="socials"
        className="px-6 py-20 pb-28 md:px-20 md:py-24 md:pb-32 flex flex-col items-center gap-10"
      >
        <div className="text-center space-y-2">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight">
            MY <span className="text-[#6b587b]">SOCIALS</span>
          </h1>
          <p className="text-sm text-[#a59daf]">
            Connect with me across the web.
          </p>
        </div>
        <Socials />
      </div>
    </div>
  );
}

function Card({ event }: { event: Event }) {
  if (!event) return null;

  return (
    <div className="flex flex-col w-full max-w-[360px] mx-auto md:mx-0 md:w-auto">
      <img
        src={event.img}
        alt={event.title}
        className="w-full max-h-[260px] md:max-w-[240px] lg:max-w-[300px] md:max-h-[260px] lg:max-h-[300px] object-cover rounded-lg border border-[#6b587b]/30 shadow-xl shadow-black/40"
      />

      <div className="text-sm mt-3 md:mt-5">
        <span className="inline-block px-2 py-0.5 mb-1 rounded bg-[#6b587b]/25 border border-[#6b587b]/50 text-[#d8cde3] font-bold">
          {event.year}
        </span>
        <p className="font-bold text-[#edeaf2]">{event.title}</p>
      </div>
    </div>
  );
}
