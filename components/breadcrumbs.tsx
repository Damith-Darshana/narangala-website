"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Home } from "lucide-react";

const labels: Record<string, string> = {
  about: "The mountain",
  trail: "Trail guide",
  gallery: "Gallery",
  weather: "Weather",
  faq: "FAQ",
  emergency: "Safety",
  blog: "Stories",
  services: "Services",
  dashboard: "Account",
  admin: "Admin",
  provider: "Provider",
  login: "Log in",
  register: "Create account",
};

function humanize(segment: string) {
  return labels[segment] ?? decodeURIComponent(segment).replace(/[-_]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

export function Breadcrumbs() {
  const pathname = usePathname();
  if (!pathname || pathname === "/") return null;

  const segments = pathname.split("/").filter(Boolean);
  let href = "";
  const crumbs = segments.map((segment, index) => {
    href += `/${segment}`;
    return { href, label: humanize(segment), current: index === segments.length - 1 };
  });

  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <ol>
        <li>
          <Link href="/" aria-label="Home"><Home size={14} strokeWidth={1.9} /><span>Home</span></Link>
        </li>
        {crumbs.map((crumb) => (
          <li key={crumb.href} aria-current={crumb.current ? "page" : undefined}>
            <ChevronRight className="breadcrumb-separator" size={13} aria-hidden="true" />
            {crumb.current ? <span className="breadcrumb-current">{crumb.label}</span> : <Link href={crumb.href}>{crumb.label}</Link>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
