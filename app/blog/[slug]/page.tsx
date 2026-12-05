import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { blogPosts } from "@/lib/schema";
import { eq, sql } from "drizzle-orm";
import type { Metadata } from "next";
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const [post] = await db.select().from(blogPosts).where(eq(blogPosts.slug, slug)).limit(1);
  if (!post || !post.isPublished) return { title: "Story not found" };
  return { title: post.title, description: post.excerpt, openGraph: { title: post.title, description: post.excerpt, type: "article", publishedTime: post.publishedAt.toISOString(), authors: [post.author], ...(post.featuredImage ? { images: [post.featuredImage] } : {}) } };
}
export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [post] = await db.select().from(blogPosts).where(eq(blogPosts.slug, slug)).limit(1);
  if (!post || !post.isPublished) notFound();
  await db.update(blogPosts).set({ viewCount: sql`${blogPosts.viewCount} + 1` }).where(eq(blogPosts.id, post.id));
  return <article className="editorial-page article-page"><Link href="/blog" className="back-link">← All stories</Link><header className="article-header"><span className="eyebrow">NARANGALA JOURNAL</span><h1>{post.title}</h1><p>{post.excerpt}</p><div className="article-byline">By {post.author} <span>·</span> {new Date(post.publishedAt).toLocaleDateString()}</div></header>{post.featuredImage && <div className="article-cover"><img src={post.featuredImage} alt="" /></div>}<div className="article-content">{post.content}</div><div className="article-end"><span>—</span><p>Thank you for exploring Narangala.</p><Link href="/trail" className="text-link">Plan your visit ↗</Link></div></article>;
}
