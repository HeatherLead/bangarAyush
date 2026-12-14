import { ArrowUpRight, Instagram, Linkedin, Twitter } from "lucide-react";

function PinterestIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M10 17l2-7" />
      <path d="M9.5 13.5a3.5 3.5 0 1 1 5.5-2.8c0 2-1.2 3.3-2.6 3.3-.8 0-1.4-.4-1.6-1" />
    </svg>
  );
}

const SOCIALS = [
  {
    label: "Instagram",
    handle: "@ayush__bangar",
    href: "https://www.instagram.com/ayush__bangar",
    icon: Instagram,
  },
  {
    label: "LinkedIn",
    handle: "in/ayushbangar",
    href: "https://www.linkedin.com/in/ayushbangar",
    icon: Linkedin,
  },
  {
    label: "Pinterest",
    handle: "pin.it/2Oo1TFpV6",
    href: "https://pin.it/2Oo1TFpV6",
    icon: PinterestIcon,
  },
  {
    label: "Twitter",
    handle: "@bangarAyush_dev",
    href: "https://x.com/bangarAyush_dev",
    icon: Twitter,
  },
];

export default function Socials() {
  return (
    <div className="grid w-full max-w-2xl grid-cols-1 gap-3.5 sm:grid-cols-2">
      {SOCIALS.map(({ label, handle, href, icon: Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center justify-between gap-4 rounded-xl border border-[#6b587b]/25 bg-[#221f25]/80 px-5 py-4 transition-colors duration-200 hover:border-[#6b587b]/70 hover:bg-[#312d35]"
        >
          <div className="flex min-w-0 items-center gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#6b587b]/30 bg-[#6b587b]/15 text-[#c7b8d6] transition-colors duration-200 group-hover:bg-[#6b587b] group-hover:text-[#edeaf2]">
              <Icon className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-[#edeaf2]">{label}</p>
              <p className="truncate text-xs text-[#a59daf]">{handle}</p>
            </div>
          </div>
          <ArrowUpRight className="h-4 w-4 shrink-0 text-[#a59daf] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#edeaf2]" />
        </a>
      ))}
    </div>
  );
}
