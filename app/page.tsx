"use client";
import Image from "next/image";
import ThreeDPerspectiveCard from "@/src/components/lightswind/3d-perspective-card";
import DockWrapper from "@/components/DockWrapper";
import ThreeDHoverGallery from "@/src/components/lightswind/3d-hover-gallery";
import ImageReveal from "@/src/components/lightswind/image-reveal";
import { ScrollTimeline } from "@/src/components/lightswind/scroll-timeline";
import ShinyText from "@/src/components/lightswind/shiny-text";
import { EVENTS } from "@/store/Data";
import { ReactLenis, useLenis } from "lenis/react";

export default function Home() {
  const lenis = useLenis((lenis) => {});
  return (
    <div className=" overflow-x-hidden relative text-[#3b3c38] ">
      <ReactLenis root />
      <DockWrapper />
      <div className=" w-screen h-screen flex justify-evenly items-center p-5 md:p-20">
        <div className=" flex gap-5 flex-col justify-center items-start">
          <h1 className=" text-9xl font-bold">
            <span className="text-[#b2c73a]">AYUSH</span> BANGAR
          </h1>
          <ShinyText
            size="xl"
            baseColor="#171717"
            shineColor="black"
            shineWidth={10}
            speed={0.1}
          >
            Software Engineer based in Mumbai, India
          </ShinyText>
        </div>

        <ThreeDPerspectiveCard
          width="300px"
          height="350px"
          image="/profile.jpg"
        />
      </div>
      <div className="">
        <h1 className="text-9xl font-bold text-center">
          MY <span className="text-[#b2c73a]">PROJECTS</span>
        </h1>
        <ThreeDHoverGallery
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
          onImageClick={(index, image) =>
            console.log(`Clicked image ${index + 1}`)
          }
          onImageHover={(index, image) =>
            console.log(`Hovered image ${index + 1}`)
          }
        />
      </div>
      <div className="p-5">
        <h1 className="text-7xl font-bold">
          MY <span className="text-[#b2c73a]">EXPERIENCES</span>
        </h1>
        <ScrollTimeline
          events={EVENTS}
          progressIndicator={true}
          cardAlignment="alternating"
          revealAnimation="scale"
          cardEffect="glow"
          smoothScroll={true}
          activeColor="#b2c73a"
        />
      </div>
      <div className="p-20 flex flex-col items-center gap-20">
        <h1 className="text-7xl font-bold text-[#b2c73a]">MY SOCIALS</h1>
        <ImageReveal />
      </div>
    </div>
  );
}
