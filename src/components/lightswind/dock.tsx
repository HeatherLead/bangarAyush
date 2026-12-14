"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

interface VerticalDockItemProps {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
  active?: boolean;
  baseItemSize: number;
  badgeCount?: number;
}

function VerticalDockItem({
  icon,
  label,
  onClick,
  active = false,
  baseItemSize,
  badgeCount,
}: VerticalDockItemProps) {
  const [showLabel, setShowLabel] = useState(false);

  return (
    <div
      style={{ width: baseItemSize, height: baseItemSize }}
      onMouseEnter={() => setShowLabel(true)}
      onMouseLeave={() => setShowLabel(false)}
      onFocus={() => setShowLabel(true)}
      onBlur={() => setShowLabel(false)}
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick();
        }
      }}
      className={`relative inline-flex items-center justify-center rounded-full border transition-colors shadow-md cursor-pointer ${active
        ? "bg-[#6b587b] text-[#f2c14e] border-[#f2c14e]/60"
        : "bg-[#36313b] text-[#edeaf2] border-[#6b587b]/35 hover:bg-[#6b587b] hover:text-white hover:border-[#6b587b]"
        }`}
      tabIndex={0}
      role="button"
      aria-label={label}
    >
      <div className="flex items-center justify-center">{icon}</div>
      {badgeCount !== undefined && badgeCount > 0 && (
        <span className="absolute -top-1.5 -right-1.5 flex items-center justify-center w-5 h-5 text-xs font-bold text-white bg-red-500 rounded-full">
          {badgeCount > 99 ? "99+" : badgeCount}
        </span>
      )}
      <AnimatePresence>
        {showLabel && (
          <motion.div
            initial={{ opacity: 0, x: -4 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -4 }}
            transition={{ duration: 0.16 }}
            className="pointer-events-none absolute right-full top-1/2 ml-3 -translate-y-1/2 w-fit whitespace-pre rounded-md bg-[#1f1c22] border border-[#6b587b]/45 px-2.5 py-1 text-xs font-medium text-[#edeaf2] shadow-lg"
            role="tooltip"
          >
            {label}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export interface DockItem {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
  active?: boolean;
  badgeCount?: number;
}

interface DockProps {
  items: DockItem[];
  className?: string;
  baseItemSize?: number;
}

export default function Dock({
  items,
  className = "",
  baseItemSize = 46,
}: DockProps) {
  return (
    <>
      {/* Desktop: Fixed vertical dock at top-left (no size growth on hover) */}
      <nav
        className={`fixed top-5 right-5 z-50 hidden md:flex flex-col items-center gap-3 w-fit rounded-2xl bg-[#2b282e]/80 backdrop-blur-xl border border-[#6b587b]/40 shadow-xl shadow-black/40 p-2.5 ${className}`}
        aria-label="Application dock"
      >
        {items.map((item, index) => (
          <VerticalDockItem
            key={index}
            icon={item.icon}
            label={item.label}
            onClick={item.onClick}
            active={item.active}
            baseItemSize={baseItemSize}
            badgeCount={item.badgeCount}
          />
        ))}
      </nav>

      {/* Mobile: Icon-only bottom app navigation bar */}
      <nav
        aria-label="Mobile navigation"
        className="fixed bottom-0 inset-x-0 z-50 flex md:hidden items-center justify-around border-t border-[#6b587b]/35 bg-[#221f25]/95 backdrop-blur-xl px-4 py-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] shadow-[0_-8px_28px_rgba(0,0,0,0.5)]"
      >
        {items.map((item, index) => (
          <button
            key={index}
            type="button"
            onClick={item.onClick}
            aria-label={item.label}
            className={`relative flex min-h-[42px] flex-1 items-center justify-center py-1.5 transition-colors cursor-pointer ${item.active
              ? "text-[#f2c14e]"
              : "text-[#a59daf] active:text-[#edeaf2]"
              }`}
          >
            <div className="flex items-center justify-center">{item.icon}</div>
            {item.active && (
              <span className="absolute -bottom-0.5 h-1 w-5 rounded-full bg-[#f2c14e]" />
            )}
          </button>
        ))}
      </nav>
    </>
  );
}
