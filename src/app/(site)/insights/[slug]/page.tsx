import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ArrowLeft } from "lucide-react";
import { FinalCta, PostCard } from "@/components/sections/home";
import { PageHero } from "@/components/sections/page-hero";
import { JsonLd } from "@/components/ui/misc";
import { Section } from "@/components/ui/section";
import { getPost, getPosts } from "@/lib/data/posts";
import { articleJsonLd } from "@/lib/seo/jsonld";
import { pageMetadata } from "@/lib/seo/metadata";
import { formatDate, readingTime } from "@/lib/utils";

export const revalidate = 3600;

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};
  return pageMetadata({
    title: post.seoTitle || post.title,
    description: post.seoDescription || post.excerpt,
    path: `/insights/${post.slug}`,
    shareTitle: post.title,
    ...(post.cover && { images: [{ url: post.cover, alt: post.title }] }),
    article: { publishedTime: post.publishedAt, tags: post.tags },
  });
}

export default async function InsightPage({ params }: PageProps<"/insights/[slug]">) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();
  const more = (await getPosts()).filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <JsonLd data={articleJsonLd(post)} />
      <PageHero
        crumbs={[
          { name: "Insights", path: "/insights" },
          { name: post.title, path: `/insights/${post.slug}` },
        ]}
        eyebrow={post.category}
        title={post.title}
        lead={post.excerpt}
      />
      <Section>
        <article className="mx-auto max-w-3xl">
          <p className="text-sm text-muted">
            By {post.author} ·{" "}
            <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time> ·{" "}
            {readingTime(post.body)} min read
          </p>
          <div className="prose-tt mt-10">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              skipHtml
              components={{
                a: ({ href = "", children }) =>
                  href.startsWith("/") ? (
                    <Link href={href}>{children}</Link>
                  ) : (
                    <a href={href} target="_blank" rel="noopener noreferrer">
                      {children}
                    </a>
                  ),
              }}
            >
              {post.body}
            </ReactMarkdown>
          </div>
          {post.tags.length > 0 && (
            <ul className="mt-12 flex flex-wrap gap-2 border-t border-line pt-8">
              {post.tags.map((t) => (
                <li
                  key={t}
                  className="rounded-full bg-surface px-3 py-1 text-xs text-ink/70 ring-1 ring-line"
                >
                  {t}
                </li>
              ))}
            </ul>
          )}
          <Link
            href="/insights"
            className="mt-10 inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-ink"
          >
            <ArrowLeft aria-hidden="true" className="size-4" /> All insights
          </Link>
        </article>
      </Section>
      {more.length > 0 && (
        <Section tone="surface">
          <h2 className="text-3xl font-semibold">Keep reading</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {more.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </Section>
      )}
      <FinalCta />
    </>
  );
}
