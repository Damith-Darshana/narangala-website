"use client";

import { useEffect, useRef, useState } from "react";
import { Play, Volume2 } from "lucide-react";

export function MountainFilm({ videoUrl, posterUrl }: { videoUrl: string | null; posterUrl: string | null }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !videoUrl) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        video.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
      } else {
        video.pause();
        setPlaying(false);
      }
    }, { threshold: 0.35 });
    observer.observe(video);
    return () => observer.disconnect();
  }, [videoUrl]);

  if (!videoUrl) return null;

  return (
    <section className="home-film-section" aria-labelledby="film-title">
      <div className="home-film-heading">
        <span className="section-eyebrow">A glimpse of the highlands</span>
        <h2 id="film-title" className="section-heading">Let the mountain speak for itself.</h2>
        <p className="section-intro">A short look at the landscapes and atmosphere waiting at Narangala.</p>
      </div>
      <div className="home-film-frame">
        <video
          ref={videoRef}
          poster={posterUrl ?? undefined}
          preload="metadata"
          muted={muted}
          loop
          playsInline
          controls
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          aria-label="A short film featuring Narangala Mountain"
        >
          <source src={videoUrl} type="video/mp4" />
          Your browser does not support embedded video.
        </video>
        {!playing && <div className="film-play-hint" aria-hidden="true"><span><Play size={19} fill="currentColor" /></span><small>Watch the mountain</small></div>}
        <button className="film-audio-toggle" type="button" onClick={() => { setMuted((value) => !value); if (videoRef.current) videoRef.current.muted = !videoRef.current.muted; }} aria-label={muted ? "Unmute video" : "Mute video"}>
          <Volume2 size={16} /> {muted ? "Sound off" : "Sound on"}
        </button>
      </div>
    </section>
  );
}
