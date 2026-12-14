import { ProjectBook } from "@/store/Data";

export interface BookAppearance {
  baseColor: string;
  accentColor: string;
  textColor?: string;
  heightPct: string;
  widthClass: string;
  tiltClass?: string;
}

export const BOOK_STYLES: Record<string, BookAppearance> = {
  vex: {
    baseColor: "#231f2b",
    accentColor: "#b794f4",
    heightPct: "h-[86%]",
    widthClass: "w-[25px] sm:w-[31px]",
  },
  sanskriti: {
    baseColor: "#3b2330",
    accentColor: "#f2c14e",
    heightPct: "h-[95%]",
    widthClass: "w-[27px] sm:w-[33px]",
  },
  "swift-nexus": {
    baseColor: "#1f2b38",
    accentColor: "#7dd3fc",
    heightPct: "h-[81%]",
    widthClass: "w-[24px] sm:w-[29px]",
  },
  "monitoring-system": {
    baseColor: "#b38c42",
    accentColor: "#1f1a24",
    textColor: "#1d1712",
    heightPct: "h-[90%]",
    widthClass: "w-[26px] sm:w-[31px]",
  },
  "poster-ecommerce": {
    baseColor: "#7a3b34",
    accentColor: "#f6ad55",
    heightPct: "h-[92%]",
    widthClass: "w-[27px] sm:w-[33px]",
  },
  "drona-kavach": {
    baseColor: "#25342d",
    accentColor: "#68d391",
    heightPct: "h-[86%]",
    widthClass: "w-[26px] sm:w-[31px]",
  },
  weather: {
    baseColor: "#263746",
    accentColor: "#90cdf4",
    heightPct: "h-[79%]",
    widthClass: "w-[24px] sm:w-[29px]",
    tiltClass: "origin-bottom-left rotate-[5deg] ml-1",
  },
};

export function BookSpineFace({
  book,
  style,
  showShelfDecor = true,
  romanClassName = "text-[6.5px] sm:text-[7.5px]",
  titleClassName = "text-[6.5px] sm:text-[7.5px]",
  paddingYClassName = "py-1 sm:py-1.5",
}: {
  book: ProjectBook;
  style: BookAppearance;
  showShelfDecor?: boolean;
  romanClassName?: string;
  titleClassName?: string;
  paddingYClassName?: string;
}) {
  const titleTextColor = style.textColor ?? "#edeaf2";
  const subTextColor = style.textColor ? "rgba(29, 23, 18, 0.72)" : "#c7b8d6";

  return (
    <div
      style={{ backgroundColor: style.baseColor }}
      className={`relative flex h-full w-full flex-col items-center justify-between overflow-hidden rounded-t-[3px] rounded-b-[2px] border border-black/35 ${paddingYClassName} px-0.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]`}
    >
      {/* Top crisp book page block edge */}
      {showShelfDecor && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-[2.5px] inset-x-[2px] h-[2.5px] rounded-t-[1px] bg-[#dcd5e4]"
        />
      )}

      {/* Soft cylindrical matte hardcover lighting */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(0,0,0,0.42) 0%, rgba(255,255,255,0.1) 28%, rgba(255,255,255,0.06) 68%, rgba(0,0,0,0.46) 100%)",
        }}
      />

      {/* Contact shadow on shelf */}
      {showShelfDecor && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[2px] -inset-x-[1px] h-[4px] rounded-full bg-black/55 blur-[1.5px]"
        />
      )}

      {/* Top accent band + Roman numeral */}
      <div className="relative z-10 flex w-full flex-col items-center gap-0.5">
        <span
          style={{ backgroundColor: style.accentColor }}
          className="h-[2px] w-3/4 rounded-full opacity-85"
        />
        <span
          style={{ color: subTextColor }}
          className={`${romanClassName} font-bold tracking-[0.08em]`}
        >
          {book.roman}
        </span>
      </div>

      {/* Vertical crisp spine title */}
      <span
        style={{ writingMode: "vertical-rl", color: titleTextColor }}
        className={`relative z-10 rotate-180 select-none whitespace-nowrap text-center ${titleClassName} font-bold tracking-[0.04em] leading-none group-hover:text-[#f2c14e] transition-colors`}
      >
        {book.spineTitle}
      </span>

      {/* Bottom minimalist accent line */}
      <span
        style={{ backgroundColor: style.accentColor }}
        className="relative z-10 h-[2px] w-2/3 rounded-full opacity-65"
      />
    </div>
  );
}
