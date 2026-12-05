import { db } from "@/lib/db";
import { mountainInfo } from "@/lib/schema";
import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Narangala Mountain",
  description: "Discover the landscape, identity and stories of Narangala Mountain in Sri Lanka’s Uva Province.",
};
export const revalidate = 3600;

export default async function AboutPage() {
  const [mountain] = await db.select().from(mountainInfo).where(eq(mountainInfo.isPublished, true)).limit(1);
  if (!mountain) notFound();
  const facts = [
    { label: "Elevation", value: mountain.elevationMeters ? `${mountain.elevationMeters} m` : "—" },
    { label: "District", value: mountain.district || "—" },
    { label: "Province", value: mountain.province || "—" },
  ];
  const features = mountain.keyFeatures?.split(",").map((item) => item.trim()).filter(Boolean) ?? [];
  return (
    <div className="editorial-page about-page">
      <header className="editorial-hero">
        <span className="eyebrow">GET TO KNOW THE MOUNTAIN</span>
        <h1>{mountain.name}</h1>
        <p className="editorial-subtitle">{[mountain.nickname, mountain.sinhalaName, mountain.tamilName].filter(Boolean).join(" · ")}</p>
        <p className="editorial-lead">{mountain.shortDescription}</p>
      </header>
      <section className="fact-strip" aria-label="Mountain facts">
        {facts.map((fact) => <div className="fact-tile" key={fact.label}><span>{fact.label}</span><strong>{fact.value}</strong></div>)}
      </section>
      {mountain.fullDescription && <section className="editorial-section"><div className="section-marker">01 / OVERVIEW</div><div><h2>A closer look at Narangala</h2><p className="long-copy">{mountain.fullDescription}</p></div></section>}
      {features.length > 0 && <section className="editorial-section"><div className="section-marker">02 / HIGHLIGHTS</div><div><h2>What makes it special</h2><div className="highlight-list">{features.map((feature, i) => <div className="highlight-item" key={`${feature}-${i}`}><span>{String(i + 1).padStart(2, "0")}</span><strong>{feature}</strong></div>)}</div></div></section>}
      {mountain.legendStory && <section className="story-panel"><span className="eyebrow">LOCAL STORY</span><h2>Legend of the mountain</h2><p>{mountain.legendStory}</p></section>}
      {mountain.historicalSignificance && <section className="editorial-section"><div className="section-marker">03 / HERITAGE</div><div><h2>History & significance</h2><p className="long-copy">{mountain.historicalSignificance}</p></div></section>}
      {mountain.religiousSignificance && <section className="editorial-section"><div className="section-marker">04 / CULTURE</div><div><h2>Cultural significance</h2><p className="long-copy">{mountain.religiousSignificance}</p></div></section>}
      {mountain.nearbyTowns && <section className="nearby-panel"><div><span className="eyebrow">EXPLORE THE AREA</span><h2>Nearby towns & places</h2><p>{mountain.nearbyTowns}</p></div><Link href="/trail" className="text-link">Explore the trail <span aria-hidden="true">↗</span></Link></section>}
    </div>
  );
}
