import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectBookSpread from "@/components/ProjectBookSpread";
import { PROJECTS } from "@/store/Data";

export function generateStaticParams() {
  return PROJECTS.map((book) => ({ slug: book.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const book = PROJECTS.find((p) => p.slug === slug);
  if (!book) {
    return { title: "Volume Not Found | Ayush Bangar" };
  }
  return {
    title: `${book.title} · Vol. ${book.roman} | Ayush Bangar`,
    description: book.chapterNote,
  };
}

export default async function ProjectBookPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const book = PROJECTS[index];

  return (
    <main className="modern-desk-surface min-h-dvh lg:h-dvh lg:max-h-dvh lg:overflow-hidden px-4 py-4 pb-24 md:pl-24 sm:px-8 sm:py-5 lg:pb-5 text-[#edeaf2] flex flex-col">
      <ProjectBookSpread book={book} bookIndex={index} />
    </main>
  );
}
