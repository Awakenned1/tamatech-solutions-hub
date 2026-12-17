import Image from "next/image";
import bot from "@/assets/tamatech-bot-1000.webp";
import { cn } from "@/lib/utils";

/**
 * TamaBot, the TamaTech mascot. Every copy on the homepage uses the same `sizes`, so the
 * browser picks the same file for all of them and downloads it once.
 */
export function Mascot({ className, decorative }: { className?: string; decorative?: boolean }) {
  return (
    <Image
      src={bot}
      alt={decorative ? "" : "TamaBot, the TamaTech mascot, giving a thumbs up"}
      priority
      sizes="(min-width: 1024px) 340px, (min-width: 640px) 26vw, 32vw"
      className={cn("h-auto animate-bot drop-shadow-[0_10px_12px_rgb(4_18_43/0.3)]", className)}
    />
  );
}

/**
 * Three TamaBots: the main one in front, with two smaller ones (about two thirds his size)
 * standing just behind him, one on each side. Sizes and overlaps are percentages of the
 * group's width, so the caller only sets that width. The artwork has empty space at its sides
 * (about 10% on the left, 16% on the right), which is why the overlaps look this large.
 */
export function MascotTeam({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-end", className)}>
      {/* The smaller two stand a little higher, as if further back, and bob out of step. */}
      <Mascot decorative className="mb-[4%] w-[38%] shrink-0 [animation-delay:-1.7s]" />
      <Mascot className="relative z-10 -ml-[16%] w-[56%] shrink-0" />
      <Mascot decorative className="mb-[4%] -ml-[18%] w-[38%] shrink-0 [animation-delay:-3.4s]" />
    </div>
  );
}
