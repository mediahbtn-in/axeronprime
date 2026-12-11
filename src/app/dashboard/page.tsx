import Link from "next/link";
import { ArrowRight, BadgeCheck, Circle, History, LineChart } from "lucide-react";
import { DemoEquityChart } from "@/components/dashboard/DemoEquityChart";
import { DemoTag, EmptyState, LiveTag, Panel } from "@/components/dashboard/ui";
import { ButtonLink } from "@/components/ui/Button";
import { requireUser } from "@/lib/auth";
import { accountsFor, DEMO_START_BALANCE, verificationSteps } from "@/lib/client-accounts";
import { formatMoney } from "@/lib/utils";

export default async function Overview({ searchParams }: { searchParams: Promise<{ welcome?: string }> }) {
  const user = await requireUser();
  const { welcome } = await searchParams;
  const [demo, live] = accountsFor(user);
  const steps = verificationSteps(user);
  const done = steps.filter((s) => s.done).length;
  const opened = new Date(user.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
  // No simulated trades have been placed, so demo equity equals the virtual starting balance.
  const chart = [
    { day: `Opened ${opened}`, equity: DEMO_START_BALANCE },
    { day: "Now", equity: demo.equity ?? DEMO_START_BALANCE },
  ];

  return (
    <div className="grid gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-ink md:text-3xl">{welcome ? "Welcome to AXERON PRIME" : "Overview"}, {user.name.split(" ")[0]}</h1>
          <p className="mt-1 text-muted">{user.accountIntent === "live" ? "Complete verification to activate your live account." : "Your demo account is ready. Practise with virtual funds."}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <ButtonLink href="/dashboard/platforms" variant="secondary">Launch platform</ButtonLink>
          {live.status !== "active" && <ButtonLink href="/dashboard/verification">Complete verification</ButtonLink>}
        </div>
      </div>

      {/* Demo widgets — clearly virtual */}
      <Panel title={<span className="flex flex-wrap items-center gap-2">Demo account {demo.id} <DemoTag /></span>} action={<span className="text-xs text-muted">Simulated — not real money</span>}>
        <dl className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {[["Balance", demo.balance], ["Equity", demo.equity], ["Available margin", demo.freeMargin], ["Used margin", demo.usedMargin]].map(([k, v]) => (
            <div key={k as string}>
              <dt className="text-xs font-semibold uppercase tracking-wider text-muted">{k}</dt>
              <dd className="num mt-1 font-display text-2xl font-extrabold text-ink">{formatMoney(v as number, demo.currency)}</dd>
              <dd className="text-[11px] font-semibold text-amber-700">Virtual funds</dd>
            </div>
          ))}
        </dl>
        <div className="mt-6"><DemoEquityChart data={chart} /></div>
        <p className="mt-2 text-xs text-muted">Demo equity history. Demo results are simulated and do not reflect live trading conditions.</p>
      </Panel>

      <div className="grid gap-6 xl:grid-cols-3">
        {/* Live account status — never simulated */}
        <Panel title={<span className="flex flex-wrap items-center gap-2">Live account <LiveTag /></span>}>
          <p className="text-sm text-muted">Status</p>
          <p className="mt-1 font-display text-xl font-bold text-ink">{live.status === "pending_verification" ? "Pending verification" : live.status === "active" ? "Active" : "Not opened"}</p>
          <dl className="mt-5 grid grid-cols-2 gap-4 text-sm">
            {["Balance", "Equity", "Available margin", "Used margin"].map((k) => (
              <div key={k}><dt className="text-muted">{k}</dt><dd className="num font-semibold text-ink">—</dd></div>
            ))}
          </dl>
          <p className="mt-4 text-xs text-muted">Live balances appear only after your account is approved and funded.</p>
          <Link href={live.status === "not_opened" ? "/dashboard/accounts" : "/dashboard/verification"} className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700">{live.status === "not_opened" ? "Apply for a live account" : "Continue verification"} <ArrowRight className="h-4 w-4" /></Link>
        </Panel>

        <Panel title="Account status" action={<span className="num text-xs font-semibold text-muted">{done}/{steps.length} complete</span>}>
          <div className="mb-4 h-2 overflow-hidden rounded-full bg-surface"><div className="h-full rounded-full bg-emerald" style={{ width: `${(done / steps.length) * 100}%` }} /></div>
          <ul className="grid gap-2.5 text-sm">
            {steps.map((s) => (
              <li key={s.id} className="flex items-center gap-2.5">
                {s.done ? <BadgeCheck className="h-4 w-4 text-emerald" aria-hidden /> : <Circle className="h-4 w-4 text-line" aria-hidden />}
                <span className={s.done ? "text-ink" : "text-muted"}>{s.label}</span>
                <span className="sr-only">{s.done ? "complete" : "incomplete"}</span>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel title="Open positions">
          <EmptyState icon={<LineChart className="h-6 w-6" />} title="No open positions">
            Positions you open in your trading platform will appear here once the platform integration is connected.
          </EmptyState>
        </Panel>
      </div>

      <Panel title="Recent transactions" action={<Link href="/dashboard/transactions" className="text-sm font-semibold text-emerald-700">View all</Link>}>
        <EmptyState icon={<History className="h-6 w-6" />} title="No transactions yet">Deposits and withdrawals on your live account will be listed here.</EmptyState>
      </Panel>
    </div>
  );
}
