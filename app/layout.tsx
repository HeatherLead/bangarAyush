import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import GradientBackground from "@/src/components/lightswind/gradient-background";
import SmokeyCursor from "@/src/components/lightswind/smokey-cursor";
import SmoothCursor from "@/src/components/lightswind/smooth-cursor";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ayush Bangar",
  description: "Software Engineer based in Mumbai, India",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased `}
      >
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
