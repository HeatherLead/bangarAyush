"use client";
import Image from "next/image";
import ThreeDPerspectiveCard from "@/src/components/lightswind/3d-perspective-card";
import DockWrapper from "@/components/DockWrapper";
import ThreeDHoverGallery from "@/src/components/lightswind/3d-hover-gallery";
import ImageReveal from "@/src/components/lightswind/image-reveal";
import ShinyText from "@/src/components/lightswind/shiny-text";
import { EVENTS, PROJECT_URLS } from "@/store/Data";
import { ReactLenis, useLenis } from "lenis/react";
import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Event } from "@/store/Data";
import ScrollSign from "@/components/ScrollSign";
gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const lenis = useLenis((lenis) => {});
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const sections = gsap.utils.toArray<HTMLDivElement>("section");

      gsap.to(sections, {
        xPercent: -100 * (sections.length - 1),
        ease: "none",
        scrollTrigger: {
          trigger: scrollRef.current,
          pin: true,
          scrub: 1,
          end: () => "+=" + scrollRef.current!.offsetWidth,
        },
      });
    });

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!lenis) return;

    const update = (time: any) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(update);
    };
  }, [lenis]);

  return (
    <div className="overflow-x-hidden text-[#3b3c38] ">
      <ReactLenis root />
      <DockWrapper />
      <div className=" w-screen h-screen flex justify-evenly items-center p-5 md:p-20">
        <div className=" flex gap-5 flex-col justify-center items-start">
          <h1 className=" text-9xl font-bold">
            <span className="text-[#b2c73a]">AYUSH</span> BANGAR
          </h1>
          <h1 className="text-lg">Software Engineer based in Mumbai, India</h1>
        </div>

        <ThreeDPerspectiveCard
          width="300px"
          height="350px"
          image="/profile.jpg"
        />
      </div>
      <ScrollSign />

      <div className="p-5 bg-[#282c20] text-white">
        <h1 className="text-7xl font-bold">
          MY <span className="text-[#b2c73a]">EXPERIENCES</span>
        </h1>

        <div className="overflow-x-hidden">
          <div ref={scrollRef} className="flex w-fit">
            <section className="h-screen w-screen relative">
              <div className="absolute bottom-1/6 left-[15%]">
                <Card event={EVENTS[0]} />
              </div>

              <div className="absolute top-1/6 right-[15%]">
                <Card event={EVENTS[1]} />
              </div>
            </section>

            <section className="h-screen w-screen relative">
              <div className="absolute bottom-1/6 left-[15%]">
                <Card event={EVENTS[2]} />
              </div>

              <div className="absolute top-1/6 right-[15%]">
                <Card event={EVENTS[3]} />
              </div>
            </section>

            <section className="h-screen w-screen relative">
              <div className="absolute bottom-1/6 left-[15%]">
                <Card event={EVENTS[4]} />
              </div>

              <div className="absolute top-1/6 right-[15%]">
                <Card event={EVENTS[5]} />
              </div>
            </section>
          </div>
        </div>
      </div>

      <div className="">
        <h1 className="text-9xl font-bold text-center mt-20">
          MY <span className="text-[#b2c73a]">PROJECTS</span>
        </h1>
        <ThreeDHoverGallery
          images={[
            "/project/vex.png",
            "/project/Sanskriti.png",
            "/project/nexus.png",
            "/project/moniter.png",
            "/project/poster.png",
            "/project/drona.png",
            "/project/weather.png",
          ]}
          titles={[
            "Vex",
            "Sanskriti",
            "Swift Nexus",
            "Monitering System",
            "Poster E-commerce",
            "Drona Kavach",
            "Weather",
          ]}
          itemWidth={4}
          itemHeight={15}
          gap={0.6}
          perspective={40}
          hoverScale={12}
          transitionDuration={1.5}
          grayscaleStrength={0.8}
          brightnessLevel={0.6}
          activeWidth={35}
          enableKeyboardNavigation={true}
          onImageClick={(index, image) => {
            const url = PROJECT_URLS[index];
            if (url) window.open(url, "_blank");
          }}
          onImageHover={(index, image) =>
            console.log(`Hovered image ${index + 1}`)
          }
        />
      </div>

      <div className="p-20 flex flex-col items-center gap-20">
        <h1 className="text-7xl font-bold text-[#b2c73a]">MY SOCIALS</h1>
        <ImageReveal />
      </div>
    </div>
  );
}

function Card({ event }: { event: Event }) {
  if (!event) return null;

  return (
    <div className="flex flex-col">
      <img
        src={event.img}
        alt={event.title}
        className=" max-w-[300px] max-h-[300px] object-cover"
      />

      <div className=" text-sm mt-5">
        <span className="text-[#b2c73a] font-bold">{event.year}</span>
        <p className=" font-bold">{event.title}</p>
      </div>
    </div>
  );
}
