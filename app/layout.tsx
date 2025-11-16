import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import GradientBackground from "@/src/components/lightswind/gradient-background";
import SmokeyCursor from "@/src/components/lightswind/smokey-cursor";
import SmoothCursor from "@/src/components/lightswind/smooth-cursor";
import "./globals.css";
const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
});

export const metadata: Metadata = {
  title: "PORTFOLIO | AYUSH",
  description: "Software Engineer based in Mumbai, India",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={` ${jetBrainsMono.variable} antialiased `}>
        <GradientBackground
          backdropBlurAmount="xl"
          className="rounded-xl shadow-xl -z-50"
        />
        <SmoothCursor
          size={15}
          color="black"
          rotateOnMove={false}
          scaleOnClick={true}
          glowEffect={true}
        />
        <SmokeyCursor
          simulationResolution={64}
          dyeResolution={512}
          densityDissipation={5}
          velocityDissipation={3}
          enableShading={false}
        />
        {children}
      </body>
    </html>
  );
}
