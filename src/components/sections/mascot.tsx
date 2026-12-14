import Image from "next/image";
import bot from "@/assets/tamatech-bot-1000.webp";
import { cn } from "@/lib/utils";

/**
 * TamaBot, the TamaTech mascot. The homepage shows him in the hero on phones and tablets and in
 * the brand statement on large screens; both use the same `sizes`, so they share one download.
 */
export function Mascot({ className }: { className?: string }) {
  return (
    <Image
      src={bot}
      alt="TamaBot, the TamaTech mascot, giving a thumbs up"
      priority
      sizes="(min-width: 1024px) 340px, (min-width: 640px) 26vw, 32vw"
      className={cn("h-auto animate-bot drop-shadow-[0_10px_12px_rgb(4_18_43/0.3)]", className)}
    />
  );
}
