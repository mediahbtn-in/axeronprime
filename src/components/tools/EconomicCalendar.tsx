"use client";
import { useEffect, useMemo, useState } from "react";
import { sampleCalendar, type Impact } from "@/content/calendar";
import { cn } from "@/lib/utils";

const CCYS = ["All", ...Array.from(new Set(sampleCalendar.map((e) => e.currency))).sort()];
const impactStyle: Record<Impact, string> = { High: "bg-red-50 text-loss ring-red-200", Medium: "bg-amber-50 text-amber-800 ring-amber-200", Low: "bg-surface text-muted ring-line" };

export function EconomicCalendar() {
  const [today, setToday] = useState<Date | null>(null);
  const [day, setDay] = useState<number | "all">("all");
  const [ccy, setCcy] = useState("All");
  const [impacts, setImpacts] = useState<Impact[]>(["High", "Medium", "Low"]);
  useEffect(() => {
    const d = new Date();
    d.setUTCHours(0, 0, 0, 0);
    setToday(d);
  }, []);
  const dateFor = (offset: number) => (today ? new Date(today.getTime() + offset * 86400000) : null);
  const rows = useMemo(
    () => sampleCalendar.filter((e) => (day === "all" || e.dayOffset === day) && (ccy === "All" || e.currency === ccy) && impacts.includes(e.impact)).sort((a, b) => a.dayOffset - b.dayOffset || a.time.localeCompare(b.time)),
    [day, ccy, impacts],
  );
  const toggle = (i: Impact) => setImpacts((p) => (p.includes(i) ? p.filter((x) => x !== i) : [...p, i]));
  const dayLabel = (o: number) => {
    const d = dateFor(o);
    return d ? d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" }) : `Day ${o + 1}`;
  };
  return (
    <div>
      <div className="mb-4 rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-900 ring-1 ring-amber-200">
        <strong>Sample calendar:</strong> these events and figures are illustrative placeholders to demonstrate the tool. No live economic data feed is connected, so actual values are not shown.
      </div>
      <div className="mb-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div role="tablist" aria-label="Day" className="flex gap-1 overflow-x-auto">
          <button role="tab" aria-selected={day === "all"} type="button" onClick={() => setDay("all")} className={cn("whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold", day === "all" ? "bg-navy text-white" : "text-muted hover:bg-surface")}>This week</button>
          {[0, 1, 2, 3, 4].map((o) => (
            <button key={o} role="tab" aria-selected={day === o} type="button" onClick={() => setDay(o)} className={cn("whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold", day === o ? "bg-navy text-white" : "text-muted hover:bg-surface")}>{o === 0 ? "Today" : dayLabel(o)}</button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <label className="sr-only" htmlFor="ec-ccy">Currency</label>
          <select id="ec-ccy" value={ccy} onChange={(e) => setCcy(e.target.value)} className="input w-auto py-2">
            {CCYS.map((c) => <option key={c}>{c}</option>)}
          </select>
          {(["High", "Medium", "Low"] as Impact[]).map((i) => (
            <button key={i} type="button" aria-pressed={impacts.includes(i)} onClick={() => toggle(i)} className={cn("rounded-full px-3 py-2 text-xs font-bold ring-1 transition", impacts.includes(i) ? impactStyle[i] : "text-muted/60 ring-line line-through")}>{i}</button>
          ))}
        </div>
      </div>
      <div className="overflow-hidden rounded-2xl bg-white ring-1 ring-line shadow-card">
        <div className="overflow-x-auto">
          <table className="data-table">
            <caption className="sr-only">Economic calendar (sample events)</caption>
            <thead className="bg-surface/60">
              <tr><th>Date</th><th>Time (UTC)</th><th>Currency</th><th>Event</th><th>Impact</th><th className="text-right">Previous</th><th className="text-right">Forecast</th><th className="text-right">Actual</th></tr>
            </thead>
            <tbody>
              {rows.map((e) => (
                <tr key={e.id}>
                  <td className="text-muted">{dayLabel(e.dayOffset)}</td>
                  <td className="num">{e.time}</td>
                  <td><span className="rounded-md bg-navy px-2 py-1 text-xs font-bold text-white">{e.currency}</span></td>
                  <td className="font-semibold text-ink">{e.event}</td>
                  <td><span className={cn("rounded-full px-2.5 py-1 text-xs font-bold ring-1", impactStyle[e.impact])}>{e.impact}</span></td>
                  <td className="num text-right text-muted">{e.previous}</td>
                  <td className="num text-right text-muted">{e.forecast}</td>
                  <td className="num text-right font-semibold">{e.actual ?? <span className="text-muted">Pending</span>}</td>
                </tr>
              ))}
              {rows.length === 0 && <tr><td colSpan={8} className="py-10 text-center text-muted">No events match your filters.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
