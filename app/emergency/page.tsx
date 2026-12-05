import { db } from "@/lib/db";
import { emergencyContacts } from "@/lib/schema";
import { asc, eq } from "drizzle-orm";
import { CONTACT_TYPE_ICONS, CONTACT_TYPE_LABELS } from "@/lib/utils";
import type { Metadata } from "next";
export const metadata: Metadata = { title: "Narangala Emergency Contacts & Safety", description: "Emergency contact information to review and save before hiking Narangala Mountain." };
export const revalidate = 3600;
export default async function EmergencyPage() {
  const contacts = await db.select().from(emergencyContacts).where(eq(emergencyContacts.isActive, true)).orderBy(asc(emergencyContacts.order));
  const grouped = contacts.reduce<Record<string, typeof contacts>>((acc, contact) => { (acc[contact.contactType] ||= []).push(contact); return acc; }, {});
  return <div className="editorial-page emergency-page"><header className="emergency-hero"><span className="eyebrow">KEEP THIS INFORMATION CLOSE</span><h1>Safety comes <em>first.</em></h1><p>Save important contact numbers before you begin your hike. Mobile coverage may be limited in some areas of the trail.</p></header>
    {contacts.length === 0 ? <div className="empty-state"><h2>Emergency contacts are being verified</h2><p>Please confirm local emergency numbers before your visit. Do not rely on this page as your only source of emergency information.</p></div> : <div className="emergency-groups">{Object.entries(grouped).map(([type, items]) => <section className="emergency-group" key={type}><div className="emergency-group-title"><span>{CONTACT_TYPE_ICONS[type] ?? "☎"}</span><h2>{CONTACT_TYPE_LABELS[type] ?? type}</h2></div><div className="emergency-contact-list">{items.map((contact) => <article className="emergency-contact" key={contact.id}><div className="emergency-contact-info"><h3>{contact.name}</h3>{contact.location && <span>{contact.location}</span>}{contact.notes && <p>{contact.notes}</p>}</div><div className="emergency-contact-actions"><a href={`tel:${contact.phoneNumber}`} className="call-button"><span>Call</span><strong>{contact.phoneNumber}</strong></a>{contact.alternativeNumber && <a href={`tel:${contact.alternativeNumber}`} className="alternate-number">Alt. {contact.alternativeNumber}</a>}</div></article>)}</div></section>)}</div>}
    <aside className="emergency-reminder"><strong>Before you set off</strong><p>Save these details offline, tell someone about your hiking plans, and follow current local guidance and trail conditions.</p></aside>
  </div>;
}
