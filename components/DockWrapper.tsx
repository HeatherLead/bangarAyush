"use client";

import Dock, { DockItem } from "@/src/components/lightswind/dock";
import { HomeIcon, Settings, Mail } from "lucide-react";

export default function DockWrapper() {
  const dockItems: DockItem[] = [
    {
      icon: <HomeIcon size={24} />,
      label: "Home",
      onClick: () => {},
    },
    {
      icon: <Settings size={24} />,
      label: "Settings",
      onClick: () => {},
    },
    {
      icon: <Mail size={24} />,
      label: "Messages",
      onClick: () => {},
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
