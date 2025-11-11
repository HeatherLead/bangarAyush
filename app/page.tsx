"use client";
import Image from "next/image";
import ThreeDPerspectiveCard from "@/src/components/lightswind/3d-perspective-card";
import DockWrapper from "@/components/DockWrapper";

export default function Home() {
  return (
    <div className=" overflow-x-hidden relative ">
      <DockWrapper />
      <div className=" w-screen h-screen flex justify-evenly items-center p-5 md:p-20">
        <div className=" flex gap-5 flex-col justify-center items-start">
          <h1 className=" text-9xl font-bold">AYUSH BANGAR</h1>
          <p className=" text-xl">Software Engineer based in Mumbai, India</p>
        </div>

        <ThreeDPerspectiveCard
          width="300px"
          height="350px"
          image="/profile.jpg"
        />
      </div>
      <div className=" w-screen h-screen flex justify-evenly items-center p-5 md:p-20">
        <div className=" flex gap-5 flex-col justify-center items-start">
          <h1 className=" text-9xl font-bold">AYUSH BANGAR</h1>
          <p className=" text-xl">Software Engineer based in Mumbai, India</p>
        </div>

        <ThreeDPerspectiveCard
          width="300px"
          height="350px"
          image="/profile.jpg"
        />
      </div>
    </div>
  );
}
