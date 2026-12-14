import Image from "next/image";
import { cn } from "@/lib/utils";

/** Real screenshot inside a minimal browser frame. */
export function BrowserFrame({
  src,
  alt,
  url,
  priority,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  className,
  tone = "light",
}: {
  src: string;
  alt: string;
  url?: string | null;
  priority?: boolean;
  sizes?: string;
  className?: string;
  tone?: "light" | "dark";
}) {
  const host = url ? url.replace(/^https?:\/\//, "").replace(/\/$/, "") : null;
  return (
    <figure
      className={cn(
        "overflow-hidden rounded-xl shadow-[0_24px_60px_-28px_rgba(6,11,29,0.45)] ring-1",
        tone === "dark" ? "bg-navy-800 ring-white/10" : "bg-white ring-line",
        className,
      )}
    >
      <div
        className={cn(
          "flex h-8 items-center gap-1.5 border-b px-3",
          tone === "dark" ? "border-white/10" : "border-line",
        )}
        aria-hidden="true"
      >
        <span className="size-2 rounded-full bg-ink/15" />
        <span className="size-2 rounded-full bg-ink/15" />
        <span className="size-2 rounded-full bg-ink/15" />
        {host && (
          <span
            className={cn(
              "ml-3 truncate rounded-md px-2 py-0.5 text-[11px]",
              tone === "dark" ? "bg-white/5 text-white/50" : "bg-surface text-muted",
            )}
          >
            {host}
          </span>
        )}
      </div>
      <div className="relative aspect-[16/10]">
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover object-top"
        />
      </div>
    </figure>
  );
}

export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return (
    <script
      type="application/ld+json"
      // JSON-LD must be inline; escape "<" so content can't close the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
