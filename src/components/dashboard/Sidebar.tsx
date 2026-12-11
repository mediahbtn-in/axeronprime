"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowDownToLine, ArrowUpFromLine, BadgeCheck, History, LayoutDashboard, LifeBuoy, Menu, MonitorSmartphone, UserCog, Wallet, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { cn } from "@/lib/utils";

export const dashNav = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/accounts", label: "My Accounts", icon: Wallet },
  { href: "/dashboard/platforms", label: "Trading Platforms", icon: MonitorSmartphone },
  { href: "/dashboard/deposits", label: "Deposits", icon: ArrowDownToLine },
  { href: "/dashboard/withdrawals", label: "Withdrawals", icon: ArrowUpFromLine },
  { href: "/dashboard/transactions", label: "Transaction History", icon: History },
  { href: "/dashboard/verification", label: "Verification", icon: BadgeCheck },
  { href: "/dashboard/profile", label: "Profile Settings", icon: UserCog },
  { href: "/dashboard/support", label: "Support", icon: LifeBuoy },
];

export function Sidebar() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const nav = (
    <nav aria-label="Client area">
      <ul className="grid gap-1">
        {dashNav.map((n) => {
          const active = n.href === "/dashboard" ? path === n.href : path.startsWith(n.href);
          return (
            <li key={n.href}>
              <Link href={n.href} onClick={() => setOpen(false)} aria-current={active ? "page" : undefined} className={cn("flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold transition", active ? "bg-white/10 text-white" : "text-white/60 hover:bg-white/5 hover:text-white")}>
                <n.icon className={cn("h-4 w-4", active && "text-emerald")} aria-hidden /> {n.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
  return (
    <>
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col bg-midnight p-5 lg:flex">
        <Link href="/" className="mb-10 px-2" aria-label="AXERON PRIME website"><Logo variant="dark" /></Link>
        {nav}
        <p className="mt-auto px-3 text-[11px] leading-relaxed text-white/35">Leveraged trading involves significant risk of loss.</p>
      </aside>
      <div className="flex items-center justify-between bg-midnight px-4 py-3 lg:hidden">
        <Link href="/dashboard" aria-label="Dashboard"><Logo variant="dark" /></Link>
        <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label="Toggle navigation" className="grid h-10 w-10 place-items-center text-white">{open ? <X /> : <Menu />}</button>
      </div>
      {open && <div className="bg-midnight px-4 pb-4 lg:hidden">{nav}</div>}
    </>
  );
}
