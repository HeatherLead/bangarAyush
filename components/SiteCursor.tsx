"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import SmoothCursor from "@/src/components/lightswind/smooth-cursor";

const DEFAULT_CURSOR_ROUTES = ["/hobbies", "/contact"];

export default function SiteCursor() {
  const pathname = usePathname();
  const [hasFinePointer, setHasFinePointer] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine) and (hover: hover)");
    const update = () => setHasFinePointer(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const useDefaultCursor = DEFAULT_CURSOR_ROUTES.some(
    (route) => pathname === route || pathname?.startsWith(`${route}/`)
  );

  if (!hasFinePointer || useDefaultCursor) return null;

  return (
    <SmoothCursor
      size={15}
      color="#6b587b"
      rotateOnMove={false}
      scaleOnClick={true}
      glowEffect={true}
    />
  );
}
