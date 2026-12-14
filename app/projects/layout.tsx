import { Caveat, Cinzel } from "next/font/google";

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-handwritten",
});

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-medieval",
});

export default function ProjectsBookLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className={`${caveat.variable} ${cinzel.variable}`}>{children}</div>
  );
}
