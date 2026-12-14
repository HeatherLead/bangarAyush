import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { PROJECTS, ProjectBook } from "@/store/Data";

interface VolumeNavProps {
  book: ProjectBook;
  bookIndex: number;
  onSelectSlug?: (slug: string) => void;
}

export function BookDeskHeader({
  book,
  onClose,
  onSelectSlug,
}: {
  book: ProjectBook;
  onClose?: () => void;
  onSelectSlug?: (slug: string) => void;
}) {
  return (
    <div className="mb-3 flex shrink-0 flex-wrap items-center justify-between gap-3">
      {onClose ? (
        <button
          type="button"
          onClick={onClose}
          className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#6b587b]/45 bg-[#221f25]/90 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#edeaf2] hover:border-[#f2c14e] hover:text-[#f2c14e] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Shelf
        </button>
      ) : (
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 rounded-lg border border-[#6b587b]/45 bg-[#221f25]/90 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#edeaf2] hover:border-[#f2c14e] hover:text-[#f2c14e] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Shelf
        </Link>
      )}

      <div className="flex flex-wrap items-center gap-1.5">
        {PROJECTS.map((item) => {
          const isActive = item.slug === book.slug;
          const classes = `rounded px-2.5 py-1 text-xs font-bold tracking-widest border transition-colors ${
            isActive
              ? "border-[#f2c14e] bg-[#f2c14e] text-[#1a1620]"
              : "border-[#6b587b]/40 bg-[#221f25]/85 text-[#c7b8d6] hover:border-[#f2c14e]/60 hover:text-[#f2c14e]"
          }`;

          if (onSelectSlug) {
            return (
              <button
                key={item.slug}
                type="button"
                onClick={() => onSelectSlug(item.slug)}
                className={`${classes} cursor-pointer`}
              >
                {item.roman}
              </button>
            );
          }

          return (
            <Link key={item.slug} href={`/projects/${item.slug}`} className={classes}>
              {item.roman}
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export function BookLeftPage({
  book,
  bookIndex,
  className = "",
}: {
  book: ProjectBook;
  bookIndex: number;
  className?: string;
}) {
  return (
    <section
      className={`relative flex min-h-0 flex-col justify-between border-b border-[#6b587b]/30 bg-[#221f25] p-4 sm:p-6 shadow-[inset_0_0_40px_rgba(12,10,16,0.45)] lg:border-r lg:border-b-0 lg:shadow-[inset_-18px_0_32px_rgba(10,8,14,0.45),inset_0_0_40px_rgba(12,10,16,0.35)] ${className}`}
    >
      <div className="flex min-h-0 flex-1 flex-col">
        <div className="flex shrink-0 items-center justify-between border-b border-[#6b587b]/30 pb-2.5">
          <span className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.22em] text-[#a59daf]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#f2c14e]" />
            VOL. {book.roman} · OVERVIEW
          </span>
          <a
            href={book.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded border border-[#f2c14e]/45 bg-[#f2c14e]/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-[#f2c14e] hover:bg-[#f2c14e] hover:text-[#1a1620] transition-colors"
          >
            {book.kind}
            <ArrowUpRight className="h-3 w-3" />
          </a>
        </div>

        <h1 className="mt-3.5 shrink-0 text-2xl sm:text-3xl font-bold tracking-tight text-[#edeaf2]">
          {book.title}
        </h1>
        <p className="mt-1 shrink-0 text-xs sm:text-sm leading-relaxed text-[#a59daf]">
          {book.chapterNote}
        </p>

        {/* Clean framed project preview */}
        <div className="mt-4 h-44 sm:h-56 lg:h-auto lg:min-h-[120px] lg:flex-1 lg:max-h-[240px]">
          <div className="relative h-full w-full overflow-hidden rounded-lg border border-[#6b587b]/40 bg-[#17141c] p-1 shadow-[0_12px_30px_rgba(0,0,0,0.5)]">
            <div className="relative h-full w-full overflow-hidden rounded-[5px]">
              <img
                src={book.image}
                alt={book.title}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Highlights */}
        <div className="mt-4 shrink-0">
          <h2 className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#9e8bb0]">
            HIGHLIGHTS
          </h2>
          <ul className="mt-2 space-y-1.5 text-xs sm:text-[13px] leading-relaxed text-[#ddd7e6]">
            {book.highlights.map((note) => (
              <li key={note} className="flex items-start gap-2">
                <span className="mt-0.5 text-[#f2c14e]">▸</span>
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Page Folio */}
      <div className="mt-3 flex shrink-0 items-center justify-end border-t border-[#6b587b]/20 pt-2.5 text-[10px] tracking-[0.2em] text-[#7b6f8a]">
        <span>FOLIO {String(bookIndex * 2 + 1).padStart(2, "0")}</span>
      </div>
    </section>
  );
}

export function BookRightPage({
  book,
  bookIndex,
  onSelectSlug,
  className = "",
}: VolumeNavProps & { className?: string }) {
  const prevBook = PROJECTS[(bookIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextBook = PROJECTS[(bookIndex + 1) % PROJECTS.length];

  return (
    <section
      className={`relative flex min-h-0 flex-col justify-between bg-[#221f25] p-4 sm:p-6 shadow-[inset_0_0_40px_rgba(12,10,16,0.45)] lg:shadow-[inset_18px_0_32px_rgba(10,8,14,0.45),inset_0_0_40px_rgba(12,10,16,0.35)] ${className}`}
    >
      <div className="min-h-0 overflow-y-auto pr-1">
        <div className="flex items-center justify-between border-b border-[#6b587b]/30 pb-2.5">
          <span className="text-[11px] font-bold tracking-[0.22em] text-[#a59daf]">
            CHRONICLE &amp; CRAFT
          </span>
          <span className="text-[10px] tracking-[0.2em] text-[#7b6f8a]">
            AYUSH BANGAR
          </span>
        </div>

        {/* Story Paragraphs */}
        <div className="mt-4 space-y-4 text-xs sm:text-sm leading-relaxed text-[#dcd6e6]">
          {book.story.map((paragraph, pIdx) => (
            <p
              key={pIdx}
              className={
                pIdx === 0
                  ? "border-l-2 border-[#f2c14e]/70 pl-3.5 text-[#edeaf2]"
                  : "text-[#c7bfd4]"
              }
            >
              {paragraph}
            </p>
          ))}
        </div>

        {/* Stack Tags */}
        <div className="mt-6">
          <h2 className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#9e8bb0]">
            DISCIPLINES &amp; STACK
          </h2>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {book.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-[#6b587b]/50 bg-[#6b587b]/15 px-2.5 py-1 text-xs font-medium text-[#e4dbf0]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Page-Turn Navigation & Folio */}
      <div className="mt-4 shrink-0 border-t border-[#6b587b]/30 pt-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            {onSelectSlug ? (
              <>
                <button
                  type="button"
                  onClick={() => onSelectSlug(prevBook.slug)}
                  className="inline-flex cursor-pointer items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#c7b8d6] hover:text-[#f2c14e] transition-colors"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Vol. {prevBook.roman}
                </button>
                <span className="text-[#6b587b]">·</span>
                <button
                  type="button"
                  onClick={() => onSelectSlug(nextBook.slug)}
                  className="inline-flex cursor-pointer items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#c7b8d6] hover:text-[#f2c14e] transition-colors"
                >
                  Vol. {nextBook.roman}
                  <ChevronRight className="h-4 w-4" />
                </button>
              </>
            ) : (
              <>
                <Link
                  href={`/projects/${prevBook.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#c7b8d6] hover:text-[#f2c14e] transition-colors"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Vol. {prevBook.roman}
                </Link>
                <span className="text-[#6b587b]">·</span>
                <Link
                  href={`/projects/${nextBook.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#c7b8d6] hover:text-[#f2c14e] transition-colors"
                >
                  Vol. {nextBook.roman}
                  <ChevronRight className="h-4 w-4" />
                </Link>
              </>
            )}
          </div>

          <span className="text-[10px] tracking-[0.2em] text-[#7b6f8a]">
            FOLIO {String(bookIndex * 2 + 2).padStart(2, "0")}
          </span>
        </div>
      </div>
    </section>
  );
}

export default function ProjectBookSpread({
  book,
  bookIndex,
  onClose,
  onSelectSlug,
}: VolumeNavProps & { onClose?: () => void }) {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-1 min-h-0 flex-col">
      <BookDeskHeader book={book} onClose={onClose} onSelectSlug={onSelectSlug} />

      {/* Open Modern Hardcover Book Spread */}
      <div className="modern-book-cover relative flex flex-1 min-h-0 flex-col rounded-xl border border-[#6b587b]/55 p-2.5 sm:p-4">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2 rounded-lg border border-[#9e8bb0]/20"
        />

        {/* Bookmark ribbon */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block absolute -top-2 left-[87.5%] z-20 h-11 w-4 -translate-x-1/2 bg-gradient-to-b from-[#f2c14e] to-[#6b587b] shadow-md"
          style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 50% 78%, 0 100%)" }}
        />

        {/* Layered Page Edges + Two-Page Spread */}
        <div className="relative flex flex-1 min-h-0 flex-col rounded-md bg-[#3c3448] p-[2px] shadow-[-4px_1px_0_#4a4158,-7px_2px_0_#2f2939,4px_1px_0_#4a4158,7px_2px_0_#2f2939,0_10px_24px_rgba(0,0,0,0.7)]">
          <div className="grid flex-1 min-h-0 grid-cols-1 overflow-hidden rounded-[4px] border border-[#6b587b]/40 bg-[#221f25] text-[#edeaf2] lg:grid-cols-2">
            <BookLeftPage book={book} bookIndex={bookIndex} />
            <BookRightPage
              book={book}
              bookIndex={bookIndex}
              onSelectSlug={onSelectSlug}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
