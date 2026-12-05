import Script from "next/script";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import Image from "next/image";
import { auth, signOut } from "@/lib/auth";
import { MobileNav } from "@/components/mobile-nav";

const inter = Inter({ subsets: ["latin"] });

// Services are intentionally hidden while the destination is being validated.
const NAV_LINKS = [
  { href: "/about", label: "The mountain" },
  { href: "/trail", label: "Trail guide" },
  { href: "/gallery", label: "Gallery" },
  { href: "/weather", label: "Weather" },
  { href: "/faq", label: "FAQ" },
  { href: "/emergency", label: "Safety" },
  { href: "/blog", label: "Stories" },
  { href: "/visit", label: "Getting here" },
  { href: "/feedback", label: "Feedback" },
];

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://narangala.pages.dev"
  ),
  title: {
    default: "Explore Narangala Mountain — The Golden Mountain of Sri Lanka",
    template: "%s | Explore Narangala",
  },
  description:
    "Discover Narangala Mountain in Uva Province, Sri Lanka. Explore the hiking trail, mountain stories, photographs, weather and visitor safety information.",
  keywords: [
    "Narangala",
    "Narangala Mountain",
    "Badulla hiking",
    "Uva Province",
    "Sri Lanka hiking",
    "Golden Mountain",
    "Thanga-malai",
  ],
  openGraph: {
    type: "website",
    locale: "en_LK",
    url: "/",
    siteName: "Explore Narangala",
    title: "Explore Narangala Mountain — The Golden Mountain of Sri Lanka",
    description:
      "Discover the mountain, explore the hiking trail and plan your visit to Narangala in Sri Lanka’s Uva Province.",
    images: [{ url: "/images/narangala-hero-wide.jpg", width: 1664, height: 1024 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Explore Narangala Mountain",
    description: "Discover the mountain and plan your visit to Narangala, Sri Lanka.",
    images: ["/images/narangala-hero-wide.jpg"],
  },
  robots: { index: true, follow: true },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  return (
    <html lang="en">
      <body className={inter.className}>
        {process.env.NODE_ENV === "production" && process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID && (
          <Script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-${process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID}`}
            crossOrigin="anonymous"
            strategy="afterInteractive"
          />
        )}
        <header className="site-nav">
          <div className="site-nav-inner">
            <Link href="/" className="brand-mark" aria-label="Explore Narangala home">
              <Image src="/images/narangala-mark.png" alt="" width={42} height={42} className="brand-symbol-image" />
              <span className="brand-copy">
                <strong>NARANGALA</strong>
                <small>Explore the Uva highlands</small>
              </span>
            </Link>

            <nav className="desktop-nav" aria-label="Main navigation">
              {NAV_LINKS.map((link) => (
                <Link key={link.href} href={link.href}>{link.label}</Link>
              ))}
              {session?.user && (
                <>
                  {(session.user as any).role === "ADMIN" && <Link href="/admin">Admin</Link>}
                  <Link href="/dashboard">Account</Link>
                  <form action={async () => { "use server"; await signOut({ redirectTo: "/" }); }}>
                    <button type="submit" className="text-xs text-white/65 hover:text-white">Logout</button>
                  </form>
                </>
              )}
              <Link href="/trail" className="nav-cta">Plan your hike</Link>
            </nav>

            <MobileNav
              links={NAV_LINKS}
              session={session?.user ? { user: { name: session.user.name, role: (session.user as any).role } } : null}
            />
          </div>
        </header>
        <main className="site-main">{children}</main>
        <footer className="site-footer">
          <div className="site-footer-inner">
            <div>
              <Link href="/" className="brand-mark">
                <Image src="/images/narangala-mark.png" alt="" width={42} height={42} className="brand-symbol-image" />
                <span className="brand-copy"><strong>NARANGALA</strong><small>Explore the Uva highlands</small></span>
              </Link>
              <p>A visitor’s guide to discovering Narangala Mountain in Uva Province, Sri Lanka. Plan thoughtfully, respect the mountain and leave no trace.</p>
            </div>
            <nav className="site-footer-links" aria-label="Footer navigation">
              {NAV_LINKS.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}
            </nav>
          </div>
        </footer>
      </body>
    </html>
  );
}
