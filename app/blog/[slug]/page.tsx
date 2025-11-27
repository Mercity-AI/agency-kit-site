import { AnimatedHeroSection } from "@/components/custom/AnimatedHeroSection";
import { AnimatedMainContent } from "@/components/custom/AnimatedMainContent";
import { generateBlogPostMetadata, generateBlogPostStructuredData } from "@/lib/metadata";
import { posts } from "@/.velite";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata | undefined> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);

  if (!post) return undefined;

  return generateBlogPostMetadata(
    post.title,
    post.summary,
    post.publishedAt,
    post.slug,
    post.image
  );
}

export default async function Blog({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const structuredData = generateBlogPostStructuredData(
    post.title,
    post.summary,
    post.publishedAt,
    post.slug
  );

  // Transform post data to match AnimatedHeroSection expectations
  const postData = {
    metadata: {
      title: post.title,
      summary: post.summary,
      publishedAt: post.publishedAt,
      image: post.image,
      tag: post.tags,
      authors: post.authors,
      readingTime: post.readingTime,
    },
  };

  return (
    <div className="min-h-screen w-full relative">
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />

      {/* Header Section */}
      <AnimatedHeroSection post={postData} />

      {/* Main Content Section */}
      <AnimatedMainContent content={post.content} />
    </div>
  );
}
