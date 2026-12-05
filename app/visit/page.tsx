import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, MapPin, Navigation, ShieldCheck, CloudSun } from "lucide-react";
import { ShareActions } from "@/components/share-actions";

export const metadata: Metadata = {
  title: "Getting to Narangala",
  description: "Find Narangala Mountain on the map and prepare for your visit to the Uva highlands of Sri Lanka.",
};

const latitude = 7.0409863;
const longitude = 81.0216805;
const mapUrl = `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`;
const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`;

export default function VisitPage() {
  return (
    <div className="visitor-info-page">
      <header className="visitor-info-header">
        <div className="section-eyebrow">Plan your journey</div>
        <h1>Getting to Narangala</h1>
        <p>Use the map to locate the mountain, check your route before travelling and confirm local access conditions before you set out.</p>
      </header>

      <section className="visitor-map-card">
        <div className="visitor-map-frame">
          <iframe title="Narangala Mountain location map" src={`https://www.google.com/maps?q=${latitude},${longitude}&z=13&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
        </div>
        <div className="visitor-map-details">
          <div className="visitor-map-pin"><MapPin size={20} /></div>
          <div className="visitor-map-copy"><h2>Narangala Mountain</h2><p>Uva Province, Sri Lanka</p><small>Map coordinates: {latitude.toFixed(6)}, {longitude.toFixed(6)}</small></div>
          <div className="visitor-map-actions"><a href={directionsUrl} target="_blank" rel="noreferrer">Get directions <Navigation size={16} /></a><a href={mapUrl} target="_blank" rel="noreferrer">Open in Google Maps <ArrowUpRight size={16} /></a></div>
        </div>
      </section>

      <section className="visitor-prep-grid">
        <article><CloudSun size={22}/><h2>Check conditions</h2><p>Mountain weather can differ from nearby towns. Review the forecast shortly before your journey.</p><Link href="/weather">View mountain weather <ArrowUpRight size={15}/></Link></article>
        <article><MapPin size={22}/><h2>Confirm your route</h2><p>Navigation apps may not show the final walking trail or current access restrictions. Confirm the trailhead locally before hiking.</p><Link href="/trail">Read the trail guide <ArrowUpRight size={15}/></Link></article>
        <article><ShieldCheck size={22}/><h2>Prepare responsibly</h2><p>Start with enough daylight, carry water and essentials, and follow local guidance. Avoid entering private land or closed areas.</p><Link href="/emergency">Read safety information <ArrowUpRight size={15}/></Link></article>
      </section>
      <div className="visitor-share-row"><div><strong>Know someone planning a trip to Uva?</strong><span>Share this visitor guide with them.</span></div><ShareActions /></div>
      <p className="visitor-map-note">The map pin is a general mountain location, not a guaranteed trailhead or parking point. Check local access and route conditions before departure.</p>
    </div>
  );
}
