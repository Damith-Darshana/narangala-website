import { db } from "@/lib/db";
import { faqs } from "@/lib/schema";
import { asc, eq } from "drizzle-orm";
import type { Metadata } from "next";
export const metadata: Metadata = { title: "Narangala Visitor FAQs", description: "Answers to common questions about visiting and hiking Narangala Mountain." };
export const revalidate = 3600;
const categoryLabels: Record<string, string> = { general: "Before your visit", hiking: "Hiking & trail", transport: "Getting here", safety: "Safety & emergency", accommodation: "Accommodation", food: "Food & water", permits: "Permits & fees" };
export default async function FAQPage() {
  const all = await db.select().from(faqs).where(eq(faqs.isPublished, true)).orderBy(asc(faqs.order));
  const grouped = all.reduce<Record<string, typeof all>>((acc, faq) => { (acc[faq.category] ||= []).push(faq); return acc; }, {});
  return <div className="editorial-page faq-page"><header className="editorial-hero"><span className="eyebrow">GOOD TO KNOW</span><h1>Questions, <em>answered.</em></h1><p className="editorial-lead">A few helpful details to make planning your visit to Narangala easier.</p></header>
    {all.length === 0 ? <div className="empty-state"><h2>Visitor information is being prepared</h2><p>Frequently asked questions will be added here as information is confirmed.</p></div> : <div className="faq-layout"><aside className="faq-aside"><span className="eyebrow">IN THIS GUIDE</span>{Object.entries(grouped).map(([cat, items]) => <a href={`#faq-${cat}`} key={cat}>{categoryLabels[cat] ?? cat}<span>{items.length}</span></a>)}</aside><div className="faq-groups">{Object.entries(grouped).map(([cat, items]) => <section id={`faq-${cat}`} className="faq-group" key={cat}><div className="section-marker">{categoryLabels[cat] ?? cat}</div>{items.map((faq, index) => <details className="faq-item" key={faq.id}><summary><span className="faq-index">{String(index + 1).padStart(2, "0")}</span><strong>{faq.question}</strong><span className="faq-plus" aria-hidden="true">+</span></summary><p>{faq.answer}</p></details>)}</section>)}</div></div>}
  </div>;
}
