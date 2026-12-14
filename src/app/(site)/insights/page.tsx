import type { Metadata } from "next";
import { FinalCta, PostCard } from "@/components/sections/home";
import { PageHero } from "@/components/sections/page-hero";
import { Section } from "@/components/ui/section";
import { getPosts } from "@/lib/data/posts";
import { pageMetadata } from "@/lib/seo/metadata";

export const revalidate = 3600;

export const metadata: Metadata = pageMetadata({
  title: "Insights on Software, AI & Marketing",
  description:
    "Practical articles on software, AI, digital marketing, design and compliance for South African businesses.",
  path: "/insights",
});

export default async function InsightsPage() {
  const posts = await getPosts();
  return (
    <>
      <PageHero
        crumbs={[{ name: "Insights", path: "/insights" }]}
        eyebrow="Insights"
        title="Practical thinking on technology and growth."
        lead="Guides and perspectives from our team on software, AI, marketing, design and compliance."
      />
      <Section>
        <h2 className="sr-only">Latest articles</h2>
        {posts.length ? (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        ) : (
          <p className="text-muted">New articles are on the way.</p>
        )}
      </Section>
      <FinalCta />
    </>
  );
}
