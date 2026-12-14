import "server-only";
import { unstable_cache } from "next/cache";
import { createPublicClient } from "@/lib/supabase/public";

export type Testimonial = {
  id: string;
  quote: string;
  authorName: string;
  authorRole: string | null;
  company: string | null;
};

const loadTestimonials = unstable_cache(
  async (): Promise<Testimonial[]> => {
    const supabase = createPublicClient();
    if (!supabase) return [];
    // RLS only exposes rows that are published, verified and consented to.
    const { data, error } = await supabase
      .from("testimonials")
      .select("id,quote,author_name,author_role,company,verified,consent_to_publish,published")
      .eq("published", true)
      .eq("verified", true)
      .eq("consent_to_publish", true)
      .order("created_at", { ascending: false })
      .limit(6);
    if (error || !data) return [];
    return data.map((row) => ({
      id: row.id as string,
      quote: row.quote as string,
      authorName: row.author_name as string,
      authorRole: (row.author_role as string | null) ?? null,
      company: (row.company as string | null) ?? null,
    }));
  },
  ["testimonials:verified"],
  { tags: ["testimonials"], revalidate: 3600 },
);

/** Verified, consented testimonials only. Returns an empty list rather than placeholders. */
export async function getTestimonials(): Promise<Testimonial[]> {
  try {
    return await loadTestimonials();
  } catch {
    return [];
  }
}
