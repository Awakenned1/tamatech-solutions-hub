import "server-only";
import { unstable_cache } from "next/cache";
import { seedPosts, type Post } from "@/content/posts";
import { createPublicClient } from "@/lib/supabase/public";

type PostRow = {
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  category: string;
  tags: string[] | null;
  cover_image: string | null;
  author_name: string;
  published_at: string;
  seo_title: string | null;
  seo_description: string | null;
};

const loadPosts = unstable_cache(
  async (): Promise<Post[] | null> => {
    const supabase = createPublicClient();
    if (!supabase) return null;
    const { data, error } = await supabase
      .from("posts")
      .select(
        "slug,title,excerpt,body,category,tags,cover_image,author_name,published_at,seo_title,seo_description",
      )
      .eq("status", "published")
      .order("published_at", { ascending: false });
    if (error || !data?.length) return null;
    return (data as PostRow[]).map((row) => ({
      slug: row.slug,
      title: row.title,
      excerpt: row.excerpt,
      body: row.body,
      category: row.category,
      tags: row.tags ?? [],
      cover: row.cover_image,
      author: row.author_name,
      publishedAt: row.published_at,
      seoTitle: row.seo_title,
      seoDescription: row.seo_description,
    }));
  },
  ["posts:published"],
  { tags: ["posts"], revalidate: 3600 },
);

/** Published insights from Supabase, or the seed articles if the database is not ready. */
export async function getPosts(): Promise<Post[]> {
  try {
    return (await loadPosts()) ?? seedPosts;
  } catch {
    return seedPosts;
  }
}

export async function getPost(slug: string) {
  const posts = await getPosts();
  return posts.find((p) => p.slug === slug) ?? null;
}
