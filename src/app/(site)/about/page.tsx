import Link from "next/link";
import { ArrowRight, Cpu, Eye, Fingerprint, KeyRound, Lock, Server, ShieldCheck, Target, Users } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { SampleNote } from "@/components/ui/Badge";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";
import { company, regulatory } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "About Us", description: "AXERON PRIME is building a premium, technology-led trading experience founded on transparency, precision and clear risk information.", path: "/about" });

const values = [
  { icon: Target, t: "Precision", d: "Accurate pricing information, clear specifications and dependable technology." },
  { icon: Eye, t: "Transparency", d: "Costs, risks and our regulatory status communicated plainly — no fine-print surprises." },
  { icon: Cpu, t: "Technology", d: "Modern infrastructure and platforms designed for performance and resilience." },
  { icon: Users, t: "Client focus", d: "Education, tools and support that put the trader's understanding first." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About AXERON PRIME" title="Precision. Technology. Opportunity." intro="We're building a trading experience for the modern trader — one that combines institutional-grade technology with radical transparency about costs and risk." crumbs={[{ name: "About Us", path: "/about" }]} />

      <Section>
        <div className="grid gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow">Our mission</p>
            <h2 className="mt-4 font-display text-3xl font-extrabold text-ink md:text-4xl">Your gateway to global financial markets — built on trust.</h2>
          </Reveal>
          <Reveal delay={100} className="space-y-4 text-lg leading-relaxed text-muted">
            <p>{company.brand} exists to make access to global markets clearer, fairer and better informed. We believe traders deserve transparent pricing, reliable technology and honest communication about the risks of leveraged products.</p>
            <p>We are currently in a pre-launch phase. As we complete our licensing and build out our services, we will publish verified information about our company, our regulatory status and our performance — and nothing we can&apos;t substantiate.</p>
          </Reveal>
        </div>
      </Section>

      <Section tone="surface">
        <SectionHeading eyebrow="Our values" title="What we stand for" align="center" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <Reveal key={v.t} delay={i * 70} className="h-full">
              <div className="card h-full p-7">
                <v.icon className="h-7 w-7 text-emerald-700" aria-hidden />
                <h3 className="mt-5 font-display text-lg font-bold text-ink">{v.t}</h3>
                <p className="mt-2 text-sm text-muted">{v.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="dark" id="security">
        <SectionHeading tone="dark" eyebrow="Security" title="How we protect you and your data" intro="Security is designed into every layer of the AXERON PRIME platform." />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {[
            { icon: Lock, t: "Encryption in transit", d: "All traffic is served over HTTPS with HSTS and modern TLS." },
            { icon: KeyRound, t: "Secure authentication", d: "Passwords are never stored in plain text; sessions are signed, HTTP-only and time-limited." },
            { icon: Fingerprint, t: "Identity verification", d: "Live accounts require KYC/AML verification through a regulated verification provider." },
            { icon: Server, t: "Hardened infrastructure", d: "Rate limiting, input validation and strict security headers on every request." },
            { icon: ShieldCheck, t: "Role-based access", d: "Staff access to client data is limited to what each role requires and is logged." },
            { icon: Eye, t: "Privacy by design", d: "We collect only the data we need, and non-essential cookies are used only with your consent." },
          ].map((x, i) => (
            <Reveal key={x.t} delay={(i % 3) * 70} className="h-full">
              <div className="h-full rounded-2xl bg-white/[0.04] p-6 ring-1 ring-white/10">
                <x.icon className="h-6 w-6 text-emerald" aria-hidden />
                <h3 className="mt-4 font-display font-bold">{x.t}</h3>
                <p className="mt-2 text-sm text-white/60">{x.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="card p-8">
            <h2 className="font-display text-xl font-bold text-ink">Company information</h2>
            <dl className="mt-5 grid gap-3 text-sm">
              {[["Trading name", company.brand], ["Legal entity", company.legalName], ["Registration no.", company.registrationNumber], ["Jurisdiction", company.jurisdiction], ["Registered office", company.registeredAddress]].map(([k, v]) => (
                <div key={k} className="grid grid-cols-[130px_1fr] gap-2"><dt className="text-muted">{k}</dt><dd className="font-semibold text-ink">{v}</dd></div>
              ))}
            </dl>
            <SampleNote className="mt-5">Bracketed values are placeholders pending final registration details.</SampleNote>
          </div>
          <div className="card p-8">
            <h2 className="font-display text-xl font-bold text-ink">Regulatory status</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">{regulatory.isRegulated ? "See our licences and authorisations." : regulatory.statusNotice}</p>
            <Link href="/legal/regulatory" className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700">Regulatory information <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div id="careers" className="card scroll-mt-28 p-8">
            <h2 className="font-display text-xl font-bold text-ink">Careers</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">We&apos;re assembling a team across technology, compliance, client services and markets. There are no open roles listed right now — we welcome speculative applications.</p>
            <Link href="/contact?topic=general" className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700">Get in touch <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
        <div id="newsroom" className="mt-6 scroll-mt-28 rounded-2xl bg-surface p-8">
          <h2 className="font-display text-xl font-bold text-ink">Newsroom</h2>
          <p className="mt-2 text-sm text-muted">Company announcements and press releases will be published here. For media enquiries, please contact us.</p>
          <ButtonLink href="/contact?topic=partnerships" variant="secondary" className="mt-5">Media enquiries</ButtonLink>
        </div>
      </Section>
    </>
  );
}
