import { Calculator, CalendarDays, Gauge, LineChart, Repeat, Ruler, Target } from "lucide-react";

const map = { calendar: CalendarDays, calculator: Calculator, ruler: Ruler, gauge: Gauge, target: Target, repeat: Repeat, line: LineChart };

export function ToolIcon({ name, className }: { name: keyof typeof map | string; className?: string }) {
  const I = map[name as keyof typeof map] ?? Calculator;
  return <I className={className} aria-hidden />;
}
