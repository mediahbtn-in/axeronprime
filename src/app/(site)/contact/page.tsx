import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/forms/ContactForm";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { company } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Contact Us", description: "Contact the AXERON PRIME support team about accounts, platforms, funding or partnerships.", path: "/contact" });

const valid = ["general", "accounts", "platforms", "funding", "technical", "complaints", "partnerships", "verification"];

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ topic?: string }> }) {
  const { topic } = await searchParams;
  return (
    <>
      <PageHero eyebrow="Contact us" title="We're here to help." intro="Questions about accounts, platforms or funding? Send us a message and our team will get back to you." crumbs={[{ name: "Contact", path: "/contact" }]} />
      <Section className="!pt-14">
        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
          <div className="card p-7 md:p-10">
            <h2 className="font-display text-2xl font-extrabold text-ink">Send us a message</h2>
            <p className="mt-1 text-muted">All fields are required.</p>
            <div className="mt-8"><ContactForm defaultTopic={topic && valid.includes(topic) ? topic : "general"} /></div>
          </div>
          <aside className="grid h-fit gap-4">
            {[
              { icon: Mail, t: "Email", d: <a href={`mailto:${company.supportEmail}`} className="font-semibold text-emerald-700">{company.supportEmail}</a> },
              { icon: Phone, t: "Phone", d: <span>{company.supportPhone} <span className="text-xs">(placeholder)</span></span> },
              { icon: Clock, t: "Support hours", d: company.supportHours },
              { icon: MapPin, t: "Registered office", d: company.registeredAddress },
            ].map((x) => (
              <div key={x.t} className="flex gap-4 rounded-2xl bg-surface p-5">
                <x.icon className="h-5 w-5 shrink-0 text-emerald-700" aria-hidden />
                <div><p className="font-display font-bold text-ink">{x.t}</p><div className="mt-1 text-sm text-muted">{x.d}</div></div>
              </div>
            ))}
            <div className="rounded-2xl bg-amber-50 p-5 text-sm text-amber-900 ring-1 ring-amber-200">
              <strong>Stay safe:</strong> AXERON PRIME will never ask for your password, or ask you to transfer funds to a personal account. If you&apos;re unsure whether a communication is genuine, contact us directly.
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
