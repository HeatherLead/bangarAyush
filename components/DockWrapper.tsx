"use client";

import Dock, { DockItem } from "@/src/components/lightswind/dock";
import { ArchiveIcon, HomeIcon, Mail } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";

export default function DockWrapper() {
  const router = useRouter();
  const pathname = usePathname();

  const dockItems: DockItem[] = [
    {
      icon: <HomeIcon size={22} />,
      label: "Home",
      active: pathname === "/",
      onClick: () => router.push("/"),
    },
    {
      icon: <ArchiveIcon size={22} />,
      label: "Archive",
      active: pathname === "/hobbies",
      onClick: () => router.push("/hobbies"),
    },
    {
      icon: <Mail size={22} />,
      label: "Messages",
      active: pathname === "/contact",
      onClick: () => router.push("/contact"),
    },
  ];

  return <Dock items={dockItems} baseItemSize={46} />;
}
