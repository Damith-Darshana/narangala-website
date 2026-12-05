import Link from "next/link";
import { db } from "@/lib/db";
import { trailInfo, trailWaypoints } from "@/lib/schema";
import { asc, eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Narangala Hiking Trail Guide", description: "Trail details, waypoints and practical safety information for planning a hike on Narangala Mountain." };
export const revalidate = 300;
const waypointIcons: Record<string, string> = { start: "↗", checkpoint: "•", viewpoint: "◎", cave: "⌁", rest_area: "Ⅱ", summit: "▲", end: "✓" };

export default async function TrailPage() {
  const [trail] = await db.select().from(trailInfo).limit(1);
  if (!trail) notFound();
  const waypoints = await db.select().from(trailWaypoints).where(eq(trailWaypoints.trailId, trail.id)).orderBy(asc(trailWaypoints.order));
  const stats = [
    { label: "Trail distance", value: `${trail.distanceKm ?? "—"} km` },
    { label: "Round trip", value: `${trail.fullRoundTripHours ?? "—"} hrs` },
    { label: "Difficulty", value: trail.difficulty ? `${trail.difficulty} · ${trail.difficultyRating}/10` : "—" },
    { label: "Elevation gain", value: trail.ascentMeters ? `${trail.ascentMeters} m` : "—" },
    { label: "Best months", value: `${trail.bestMonthsStart ?? "—"}–${trail.bestMonthsEnd ?? "—"}` },
    { label: "Guide", value: trail.requiresGuide ? "Required" : "Not specified as required" },
  ];
  return (
    <div className="editorial-page trail-page">
      <header className="editorial-hero trail-hero">
        <span className="eyebrow">PLAN YOUR ADVENTURE</span><h1>The trail to <em>Narangala.</em></h1>
        <p className="editorial-lead">A little preparation goes a long way. Use this guide to understand the route and plan a thoughtful visit.</p>
        <div className="trailhead-chip"><span className="chip-dot" /> Trailhead <strong>{trail.trailheadLocation}</strong></div>
      </header>
      <section className="trail-stat-grid">{stats.map((stat) => <div className="trail-stat" key={stat.label}><span>{stat.label}</span><strong>{stat.value}</strong></div>)}</section>
      <section className="editorial-section waypoint-section"><div className="section-marker">THE ROUTE</div><div><h2>Follow the waypoints</h2><p className="section-description">A sequence of places recorded along this trail. Distances and altitude are shown where available.</p>
        {waypoints.length ? <ol className="waypoint-timeline">{waypoints.map((wp, index) => <li className="waypoint-row" key={wp.id}><div className="waypoint-rail"><span className="waypoint-number">{waypointIcons[wp.waypointType] ?? String(index + 1).padStart(2, "0")}</span></div><div className="waypoint-content"><div className="waypoint-heading"><h3>{wp.name}</h3><span>{wp.distanceFromStartKm ?? "—"} km · {wp.altitudeMeters ?? "—"} m</span></div><p>{wp.description}</p>{wp.estimatedTimeFromStartMinutes !== null && <small>About {wp.estimatedTimeFromStartMinutes} min from the start</small>}</div></li>)}</ol> : <div className="empty-state"><strong>Route details are being prepared</strong><p>Detailed waypoints will appear here when they are available.</p></div>}
      </div></section>
      <section className="trail-notes-grid">
        {trail.safetyTips && <article className="note-card note-warm"><span className="eyebrow">BEFORE YOU GO</span><h2>Safety first</h2><p>{trail.safetyTips}</p></article>}
        {trail.waterAvailability && <article className="note-card"><span className="eyebrow">ON THE ROUTE</span><h2>Water availability</h2><p>{trail.waterAvailability}</p></article>}
        {trail.mobileCoverage && <article className="note-card"><span className="eyebrow">STAY PREPARED</span><h2>Mobile coverage</h2><p>{trail.mobileCoverage}</p></article>}
        {trail.emergencyNotes && <article className="note-card note-alert"><span className="eyebrow">IMPORTANT</span><h2>Emergency information</h2><p>{trail.emergencyNotes}<br /><Link href="/emergency" className="text-link">View emergency contacts ↗</Link></p></article>}
      </section>
    </div>
  );
}
