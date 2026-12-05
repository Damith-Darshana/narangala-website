"use client";

import { useState } from "react";
import { Check, Copy, Share2 } from "lucide-react";

export function ShareActions() {
  const [copied, setCopied] = useState(false);

  async function sharePage() {
    const url = window.location.href;
    const title = "Explore Narangala Mountain";
    if (navigator.share) {
      try { await navigator.share({ title, text: "Discover Narangala Mountain in Sri Lanka’s Uva highlands.", url }); } catch { /* User cancelled the share sheet. */ }
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.prompt("Copy this page link:", url);
    }
  }

  return (
    <button type="button" onClick={sharePage} className="narangala-share-button">
      {copied ? <Check size={17} /> : navigatorShareIcon()}
      {copied ? "Link copied" : "Share this page"}
    </button>
  );
}

function navigatorShareIcon() { return <Share2 size={17} />; }
