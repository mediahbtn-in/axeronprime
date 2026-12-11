import Link from "next/link";
import { MonitorSmartphone } from "lucide-react";
import { Panel, PageTitle } from "@/components/dashboard/ui";
import { platforms } from "@/content/platforms";

export default function DashPlatforms() {
  return (
    <>
      <PageTitle title="Trading Platforms" intro="Access your platform credentials and downloads." />
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {platforms.map((p) => (
          <Panel key={p.slug} title={p.name}>
            <p className="text-sm text-muted">{p.description}</p>
            <p className="mt-4 flex items-center gap-2 text-xs text-muted"><MonitorSmartphone className="h-4 w-4" aria-hidden />{p.devices.join(" · ")}</p>
            <div className="mt-5 rounded-xl bg-surface p-4 text-sm">
              <p className="font-semibold text-ink">Credentials &amp; downloads</p>
              <p className="mt-1 text-muted">Platform login details and download links will be issued here once the {p.vendor === "AXERON PRIME" ? "platform" : `${p.vendor} server`} connection is live.</p>
            </div>
            <Link href={`/platforms/${p.slug}`} className="mt-4 inline-block text-sm font-semibold text-emerald-700">Platform guide →</Link>
          </Panel>
        ))}
      </div>
    </>
  );
}
