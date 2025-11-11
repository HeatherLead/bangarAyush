"use client";
import DockWrapper from "@/components/DockWrapper";
import React from "react";
import {
  ThreeDMarquee,
  MarqueeImage,
} from "@/src/components/lightswind/3d-marquee";

const page = () => {
  const images: MarqueeImage[] = Array.from({ length: 26 }, (_, i) => ({
    src: `/archive/${i + 1}.jpg`,
    alt: `Archive image ${i + 1}`,
  }));

  return (
    <div className=" overflow-x-hidden relative text-[#3b3c38] ">
      <DockWrapper />
      <div className="px-40 py-20 relative">
        <h1 className=" text-center text-8xl font-bold absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 text-[#b2c73a]">
          MY ARCHIVE
        </h1>
        <ThreeDMarquee images={images} />
      </div>
    </div>
  );
};

export default page;
