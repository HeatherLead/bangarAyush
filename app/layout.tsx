import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import GradientBackground from "@/src/components/lightswind/gradient-background";
import SiteCursor from "@/components/SiteCursor";
import DockWrapper from "@/components/DockWrapper";
import "./globals.css";
const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
});

export const metadata: Metadata = {
  title: "ayush bangar",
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
        <SiteCursor />
        <DockWrapper />
        {children}
      </body>
    </html>
  );
}
