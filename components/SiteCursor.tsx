"use client";

import { useEffect, useState } from "react";
import SmoothCursor from "@/src/components/lightswind/smooth-cursor";

export default function SiteCursor() {
  const [hasFinePointer, setHasFinePointer] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine) and (hover: hover)");
    const update = () => setHasFinePointer(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  if (!hasFinePointer) return null;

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
