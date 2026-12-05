import Link from "next/link";
import { db } from "@/lib/db";
import { blogPosts } from "@/lib/schema";
import { desc, eq } from "drizzle-orm";
import type { Metadata } from "next";
export const metadata: Metadata = { title: "Stories from Narangala", description: "Stories, notes and updates about Narangala Mountain and the surrounding Uva highlands." };
export const revalidate = 60;
export default async function BlogListPage() {
  const posts = await db.select().from(blogPosts).where(eq(blogPosts.isPublished, true)).orderBy(desc(blogPosts.publishedAt));
  const [featured, ...rest] = posts;
  return <div className="editorial-page stories-page"><header className="editorial-hero"><span className="eyebrow">FIELD NOTES & LOCAL STORIES</span><h1>Stories from <em>Narangala.</em></h1><p className="editorial-lead">Discover the mountain through stories, useful notes and updates from the people who know it.</p></header>
    {!featured ? <div className="empty-state"><span className="empty-mark">N</span><h2>Stories are on their way</h2><p>New articles and updates will be published here.</p></div> : <><Link href={`/blog/${featured.slug}`} className="featured-story">{featured.featuredImage && <div className="featured-story-image"><img src={featured.featuredImage} alt="" /></div>}<div className="featured-story-copy"><span className="eyebrow">LATEST STORY</span><h2>{featured.title}</h2><p>{featured.excerpt}</p><span className="text-link">Read story ↗</span><small>By {featured.author} · {new Date(featured.publishedAt).toLocaleDateString()}</small></div></Link>
    {rest.length > 0 && <section className="story-list-section"><div className="section-heading-row"><h2>More to explore</h2><span>{rest.length} {rest.length === 1 ? "story" : "stories"}</span></div><div className="story-grid">{rest.map((post) => <Link className="story-card" key={post.id} href={`/blog/${post.slug}`}>{post.featuredImage && <img src={post.featuredImage} alt="" loading="lazy" />}<div><small>{new Date(post.publishedAt).toLocaleDateString()}</small><h3>{post.title}</h3><p>{post.excerpt}</p><span className="text-link">Read story ↗</span></div></Link>)}</div></section>}</>}
  </div>;
}
