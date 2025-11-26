"use client";

import Dock, { DockItem } from "@/src/components/lightswind/dock";
import { HomeIcon, ArchiveIcon, Mail } from "lucide-react";

export default function DockWrapper() {
  const dockItems: DockItem[] = [
    {
      icon: <HomeIcon size={24} />,
      label: "Home",
      onClick: () => {
        window.open("/", "_self");
      },
    },
    {
      icon: <ArchiveIcon size={24} />,
      label: "Archive",
      onClick: () => {
        window.open("/hobbies", "_self");
      },
    },
    {
      icon: <Mail size={24} />,
      label: "Messages",
      onClick: () => {
        window.open("/contact", "_self");
      },
    },
  ];

  return (
    <Dock
      items={dockItems}
      position="top"
      magnification={70}
      baseItemSize={50}
    />
  );
}
