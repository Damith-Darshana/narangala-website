import Link from "next/link";
import Image from "next/image";
import { MountainFilm } from "@/components/mountain-film";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Compass,
  Mountain,
  Camera,
  ShieldCheck,
  MapPinned,
  Route,
  CloudSun as WeatherIcon,
} from "lucide-react";

const highlights = [
  {
    href: "/trail",
    icon: Mountain,
    title: "The hiking trail",
    description: "Get familiar with the route, trail conditions, waypoints and what to bring before you set off.",
  },
  {
    href: "/about",
    icon: Compass,
    title: "Discover the mountain",
    description: "Explore Narangala’s landscape, local stories, history and its place in the Uva highlands.",
  },
  {
    href: "/gallery",
    icon: Camera,
    title: "See the views",
    description: "Take a visual preview of the mountain and the scenery that makes the climb memorable.",
  },
  {
    href: "/weather",
    icon: WeatherIcon,
    title: "Check the weather",
    description: "Review the latest available mountain weather information before planning your visit.",
  },
  {
    href: "/emergency",
    icon: ShieldCheck,
    title: "Stay prepared",
    description: "Keep important safety guidance and emergency contact information close at hand.",
  },
  {
    href: "/faq",
    icon: MapPinned,
    title: "Plan your visit",
    description: "Find answers to common questions about reaching Narangala and preparing for the hike.",
  },
];

function publicR2Url(key: string | undefined) {
  const base = process.env.NEXT_PUBLIC_R2_PUBLIC_URL;
  return base && key ? `${base.replace(/\/$/, "")}/${key.replace(/^\//, "")}` : null;
}

export default function Home() {
  const filmUrl = publicR2Url(process.env.NEXT_PUBLIC_NARANGALA_VIDEO_KEY);
  const filmPosterUrl = publicR2Url(process.env.NEXT_PUBLIC_NARANGALA_VIDEO_POSTER_KEY);
  return (
    <div className="home-page">
      <section className="home-hero" aria-labelledby="hero-title">
        <picture>
          <source media="(max-width: 767px)" srcSet="/images/narangala-hero-mobile.jpg" />
          <Image
            src="/images/narangala-hero-wide.jpg"
            alt="Narangala Mountain rising above the Uva highlands at sunset"
            fill
            priority
            sizes="100vw"
            quality={88}
          />
        </picture>
        <div className="hero-content">
          <div className="hero-kicker"><span /> Uva Province · Sri Lanka</div>
          <h1 id="hero-title" className="hero-title">Find your way<br />to <em>Narangala.</em></h1>
          <p className="hero-description">
            A mountain of golden grasslands, open skies and unforgettable views.
            Discover the trail and plan your visit to one of Uva’s striking highland landscapes.
          </p>
          <div className="hero-actions">
            <Link href="/trail" className="button-primary">Explore the trail <ArrowRight size={17} /></Link>
            <Link href="/about" className="button-secondary">Discover Narangala <ArrowDownRight size={17} /></Link>
          </div>
          <div className="hero-facts" aria-label="Mountain highlights">
            <div className="hero-fact"><strong>Mountain trail</strong><span>Outdoor discovery</span></div>
            <div className="hero-fact"><strong>Uva</strong><span>Sri Lanka</span></div>
            <div className="hero-fact"><strong>Open views</strong><span>Mountain scenery</span></div>
          </div>
        </div>
      </section>

      <section className="home-section">
        <div className="intro-grid">
          <div>
            <div className="section-eyebrow">A mountain worth discovering</div>
            <h2 className="section-heading">A different kind of escape in the Uva hills.</h2>
            <p className="section-intro">
              Narangala is known for its distinctive ridgeline and sweeping views across the surrounding countryside.
              Whether you are travelling through Ella or exploring the Uva Province, use this guide to get to know the mountain before your visit.
            </p>
            <Link href="/about" className="text-link">Get to know the mountain <ArrowRight size={16} /></Link>
          </div>
          <div className="intro-visual">
            <Image src="/images/narangala-hero-wide.jpg" alt="Golden evening light over the Narangala ridgeline" fill sizes="(max-width: 767px) 100vw, 50vw" />
            <div className="intro-visual-caption">The Uva highlands · Sri Lanka</div>
          </div>
        </div>
      </section>

      <MountainFilm videoUrl={filmUrl} posterUrl={filmPosterUrl} />

      <section className="home-section visitor-journey-section" aria-labelledby="visitor-journey-title">
        <div className="section-eyebrow">A simple plan for your visit</div>
        <h2 id="visitor-journey-title" className="section-heading">From first look to mountain trail.</h2>
        <p className="section-intro">Follow these four steps to get familiar with Narangala, prepare for the route and make a safer plan before you travel.</p>
        <div className="visitor-journey-grid">
          <Link href="/about" className="journey-step">
            <span className="journey-step-number">01</span><span className="journey-step-icon"><Compass size={20} /></span>
            <span className="journey-step-title">Discover</span><span className="journey-step-copy">Get to know the mountain, its landscape and local stories.</span><span className="journey-step-link">Meet Narangala <ArrowUpRight size={15} /></span>
          </Link>
          <Link href="/trail" className="journey-step">
            <span className="journey-step-number">02</span><span className="journey-step-icon"><Route size={20} /></span>
            <span className="journey-step-title">Plan your route</span><span className="journey-step-copy">Review trail details, waypoints and what to prepare.</span><span className="journey-step-link">Read the trail guide <ArrowUpRight size={15} /></span>
          </Link>
          <Link href="/weather" className="journey-step">
            <span className="journey-step-number">03</span><span className="journey-step-icon"><WeatherIcon size={20} /></span>
            <span className="journey-step-title">Check conditions</span><span className="journey-step-copy">Look at the mountain forecast before setting out.</span><span className="journey-step-link">Check the weather <ArrowUpRight size={15} /></span>
          </Link>
          <Link href="/emergency" className="journey-step">
            <span className="journey-step-number">04</span><span className="journey-step-icon"><ShieldCheck size={20} /></span>
            <span className="journey-step-title">Stay prepared</span><span className="journey-step-copy">Keep safety guidance and emergency information close.</span><span className="journey-step-link">Review safety advice <ArrowUpRight size={15} /></span>
          </Link>
        </div>
      </section>

      <section className="home-section" style={{ paddingTop: 20 }}>
        <div className="section-eyebrow">Explore more</div>
        <h2 className="section-heading">More ways to explore Narangala.</h2>
        <p className="section-intro">Browse photographs, visitor answers and stories from the mountain and the surrounding Uva highlands.</p>
        <div className="feature-grid">
          {highlights.map(({ href, icon: Icon, title, description }) => (
            <Link href={href} className="feature-card" key={href}>
              <div className="feature-icon"><Icon size={21} strokeWidth={1.8} /></div>
              <h3>{title}</h3>
              <p>{description}</p>
              <div className="card-arrow"><ArrowUpRight size={17} /></div>
            </Link>
          ))}
        </div>
      </section>

      <section className="home-section" style={{ paddingTop: 12 }}>
        <div className="visit-banner">
          <div>
            <div className="section-eyebrow">Make the most of your visit</div>
            <h2>Know the route before you reach the mountain.</h2>
          </div>
          <Link href="/trail" className="button-primary">Open trail guide <ArrowRight size={17} /></Link>
        </div>
      </section>
    </div>
  );
}

