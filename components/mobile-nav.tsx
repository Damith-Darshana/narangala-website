"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";

export function MobileNav({
  links,
  session,
}: {
  links: { href: string; label: string }[];
  session: { user?: { name?: string | null; role?: string } } | null;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="mobile-nav-wrap">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="mobile-menu-button"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={open}
        aria-controls="mobile-navigation"
      >
        {open ? <X size={21} /> : <Menu size={21} />}
      </button>

      {open && (
        <div className="mobile-menu-panel" id="mobile-navigation">
          <div className="mb-4 text-[10px] font-bold uppercase tracking-[.2em] text-amber-300">Explore Narangala</div>
          <nav aria-label="Mobile navigation">
            {links.map((link) => (
              <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>
                {link.label}<ArrowUpRight size={15} className="text-amber-300" />
              </Link>
            ))}
          </nav>
          {session?.user ? (
            <div className="mt-4 border-t border-white/10 pt-3">
              {session.user.role === "ADMIN" && <Link href="/admin" onClick={() => setOpen(false)}>Admin dashboard</Link>}
              <Link href="/dashboard" onClick={() => setOpen(false)}>My account</Link>
              <form action="/api/auth/signout" method="post" className="pt-4">
                <button type="submit" className="text-sm text-red-300">Log out</button>
              </form>
            </div>
          ) : (
            <div className="mt-4 grid grid-cols-2 gap-3">
              <Link href="/login" onClick={() => setOpen(false)} className="!justify-center !min-h-12 !border !border-white/15 !rounded-full">Log in</Link>
              <Link href="/register" onClick={() => setOpen(false)} className="!justify-center !min-h-12 !border-0 !rounded-full !bg-white !text-slate-950">Create account</Link>
            </div>
          )}
          <Link href="/trail" onClick={() => setOpen(false)} className="mobile-menu-cta">Explore the trail</Link>
        </div>
      )}
    </div>
  );
}
