import { db } from "@/lib/db";
import { galleryImages, users } from "@/lib/schema";
import { desc, eq } from "drizzle-orm";
import { r2Url } from "@/lib/r2-client";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Narangala Photo Gallery", description: "A collection of photographs shared by visitors who explored Narangala Mountain." };
export const revalidate = 60;

export default async function PublicGalleryPage() {
  const photos = await db.select({ id: galleryImages.id, title: galleryImages.title, description: galleryImages.description, r2Key: galleryImages.r2Key, createdAt: galleryImages.createdAt, uploaderFirstName: users.firstName, uploaderLastName: users.lastName }).from(galleryImages).innerJoin(users, eq(users.id, galleryImages.userId)).where(eq(galleryImages.status, "approved")).orderBy(desc(galleryImages.createdAt));
  return (
    <div className="editorial-page gallery-page">
      <header className="editorial-hero"><span className="eyebrow">SEEN THROUGH VISITORS’ EYES</span><h1>Moments from <em>the mountain.</em></h1><p className="editorial-lead">A growing collection of photographs shared by people who have explored Narangala.</p><div className="gallery-count">{photos.length} {photos.length === 1 ? "photograph" : "photographs"} shared</div></header>
      {photos.length === 0 ? <div className="empty-state gallery-empty"><span className="empty-mark">N</span><h2>The gallery is just getting started</h2><p>Visitor photographs will appear here after they have been reviewed and approved.</p></div> : <div className="visitor-gallery">{photos.map((photo, index) => { const url = r2Url(photo.r2Key); return url ? <figure className={`visitor-photo photo-${index % 6}`} key={photo.id}><img src={url} alt={photo.title || "Narangala Mountain shared by a visitor"} loading="lazy" /><figcaption><div><strong>{photo.title || "Narangala"}</strong>{photo.description && <p>{photo.description}</p>}<small>Shared by {photo.uploaderFirstName} {photo.uploaderLastName}</small></div></figcaption></figure> : null; })}</div>}
    </div>
  );
}
