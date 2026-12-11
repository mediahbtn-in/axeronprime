/**
 * Economic calendar — SAMPLE EVENTS for layout and filtering demonstration only.
 * In production, connect an economic calendar data feed and remove this sample set.
 * Forecast/previous/actual values here are illustrative and not real releases.
 */
export type Impact = "High" | "Medium" | "Low";
export type CalendarEvent = {
  id: string;
  dayOffset: number; // days from "today" in the viewer's week
  time: string; // UTC HH:mm
  currency: string;
  event: string;
  impact: Impact;
  previous: string;
  forecast: string;
  actual: string | null;
};

export const sampleCalendar: CalendarEvent[] = [
  { id: "1", dayOffset: 0, time: "07:00", currency: "GBP", event: "GDP m/m", impact: "High", previous: "0.2%", forecast: "0.1%", actual: null },
  { id: "2", dayOffset: 0, time: "10:00", currency: "EUR", event: "ZEW Economic Sentiment", impact: "Medium", previous: "10.3", forecast: "12.0", actual: null },
  { id: "3", dayOffset: 0, time: "13:30", currency: "USD", event: "Core CPI m/m", impact: "High", previous: "0.3%", forecast: "0.3%", actual: null },
  { id: "4", dayOffset: 0, time: "15:30", currency: "USD", event: "Crude Oil Inventories", impact: "Low", previous: "-1.2M", forecast: "-0.8M", actual: null },
  { id: "5", dayOffset: 1, time: "00:30", currency: "AUD", event: "Employment Change", impact: "High", previous: "15.2K", forecast: "20.0K", actual: null },
  { id: "6", dayOffset: 1, time: "08:30", currency: "CHF", event: "SNB Policy Rate", impact: "High", previous: "1.25%", forecast: "1.25%", actual: null },
  { id: "7", dayOffset: 1, time: "13:30", currency: "USD", event: "Initial Jobless Claims", impact: "Medium", previous: "218K", forecast: "220K", actual: null },
  { id: "8", dayOffset: 1, time: "13:30", currency: "USD", event: "PPI m/m", impact: "Medium", previous: "0.2%", forecast: "0.2%", actual: null },
  { id: "9", dayOffset: 2, time: "09:00", currency: "EUR", event: "Final CPI y/y", impact: "Medium", previous: "2.4%", forecast: "2.4%", actual: null },
  { id: "10", dayOffset: 2, time: "13:30", currency: "CAD", event: "Retail Sales m/m", impact: "Medium", previous: "-0.1%", forecast: "0.3%", actual: null },
  { id: "11", dayOffset: 2, time: "14:15", currency: "USD", event: "Industrial Production m/m", impact: "Low", previous: "0.1%", forecast: "0.0%", actual: null },
  { id: "12", dayOffset: 3, time: "03:00", currency: "JPY", event: "BoJ Policy Rate", impact: "High", previous: "0.25%", forecast: "0.25%", actual: null },
  { id: "13", dayOffset: 3, time: "07:00", currency: "GBP", event: "Claimant Count Change", impact: "Medium", previous: "8.9K", forecast: "10.2K", actual: null },
  { id: "14", dayOffset: 3, time: "19:00", currency: "USD", event: "FOMC Statement & Rate Decision", impact: "High", previous: "4.50%", forecast: "4.50%", actual: null },
  { id: "15", dayOffset: 4, time: "21:45", currency: "NZD", event: "GDP q/q", impact: "High", previous: "0.4%", forecast: "0.3%", actual: null },
  { id: "16", dayOffset: 4, time: "12:45", currency: "EUR", event: "ECB Main Refinancing Rate", impact: "High", previous: "3.15%", forecast: "3.15%", actual: null },
];
