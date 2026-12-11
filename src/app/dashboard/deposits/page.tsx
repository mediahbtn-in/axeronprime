import Link from "next/link";
import { Lock } from "lucide-react";
import { EmptyState, Panel, PageTitle } from "@/components/dashboard/ui";
import { fundingMethods } from "@/content/accounts";

export default function Deposits() {
  return (
    <>
      <PageTitle title="Deposits" intro="Fund your live trading account." />
      <Panel>
        <EmptyState icon={<Lock className="h-6 w-6" />} title="Deposits are not yet available">
          Funding is enabled only for approved, verified live accounts. <Link href="/dashboard/verification" className="font-semibold text-emerald-700">Complete verification</Link> to continue. Demo accounts use virtual funds and cannot be funded.
        </EmptyState>
      </Panel>
      <Panel title="Supported methods (indicative)" className="mt-6">
        <ul className="grid gap-3 text-sm">
          {fundingMethods.map((m) => <li key={m.method} className="flex flex-wrap justify-between gap-2 border-b border-line pb-3 last:border-0"><span className="font-semibold text-ink">{m.method}</span><span className="text-muted">{m.deposit} · {m.fee}</span></li>)}
        </ul>
      </Panel>
    </>
  );
}
