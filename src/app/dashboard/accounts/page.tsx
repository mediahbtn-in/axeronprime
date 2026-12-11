import Link from "next/link";
import { DemoTag, LiveTag, Panel, PageTitle } from "@/components/dashboard/ui";
import { ButtonLink } from "@/components/ui/Button";
import { requireUser } from "@/lib/auth";
import { accountsFor } from "@/lib/client-accounts";
import { formatMoney } from "@/lib/utils";

export default async function AccountsPage() {
  const user = await requireUser();
  const accounts = accountsFor(user);
  return (
    <>
      <PageTitle title="My Accounts" intro="Your demo and live trading accounts." />
      <div className="grid gap-6 lg:grid-cols-2">
        {accounts.map((a) => (
          <Panel key={a.kind} title={<span className="flex items-center gap-2">{a.kind === "demo" ? "Demo account" : "Live account"} {a.kind === "demo" ? <DemoTag /> : <LiveTag />}</span>}>
            <dl className="grid grid-cols-2 gap-4 text-sm">
              {[["Account number", a.id], ["Account type", a.type], ["Platform", a.platform], ["Currency", a.currency], ["Status", a.status === "active" ? "Active" : a.status === "pending_verification" ? "Pending verification" : "Not opened"], ["Balance", a.balance == null ? "—" : `${formatMoney(a.balance, a.currency)}${a.kind === "demo" ? " (virtual)" : ""}`]].map(([k, v]) => (
                <div key={k}><dt className="text-muted">{k}</dt><dd className="num font-semibold text-ink">{v}</dd></div>
              ))}
            </dl>
            <div className="mt-6 flex flex-wrap gap-2">
              {a.kind === "demo" ? (
                <ButtonLink href="/dashboard/platforms" variant="secondary" size="sm">Open in platform</ButtonLink>
              ) : a.status === "not_opened" ? (
                <ButtonLink href="/dashboard/verification" size="sm">Apply for a live account</ButtonLink>
              ) : (
                <ButtonLink href="/dashboard/verification" size="sm">Continue verification</ButtonLink>
              )}
            </div>
          </Panel>
        ))}
      </div>
      <p className="mt-6 text-sm text-muted">Need a Raw / Pro account or a different base currency? <Link href="/dashboard/support" className="font-semibold text-emerald-700">Contact support</Link> — additional accounts can be added once your live profile is approved.</p>
    </>
  );
}
