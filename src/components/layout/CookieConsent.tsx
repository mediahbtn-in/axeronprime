"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Cookie } from "lucide-react";
import { Button } from "@/components/ui/Button";

type Consent = { necessary: true; analytics: boolean; marketing: boolean; updatedAt: string };
const KEY = "ap_cookie_consent_v1";
const EVENT = "ap:open-cookie-settings";

export function readConsent(): Consent | null {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Consent) : null;
  } catch {
    return null;
  }
}

export function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [custom, setCustom] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    const c = readConsent();
    if (!c) setVisible(true);
    else {
      setAnalytics(c.analytics);
      setMarketing(c.marketing);
    }
    const open = () => {
      setVisible(true);
      setCustom(true);
    };
    window.addEventListener(EVENT, open);
    return () => window.removeEventListener(EVENT, open);
  }, []);

  const save = (a: boolean, m: boolean) => {
    const c: Consent = { necessary: true, analytics: a, marketing: m, updatedAt: new Date().toISOString() };
    localStorage.setItem(KEY, JSON.stringify(c));
    document.cookie = `ap_consent=${a ? "a" : ""}${m ? "m" : ""}n; path=/; max-age=${60 * 60 * 24 * 180}; samesite=lax`;
    window.dispatchEvent(new CustomEvent("ap:consent-updated", { detail: c }));
    setVisible(false);
    setCustom(false);
  };

  if (!visible) return null;

  return (
    <div role="dialog" aria-modal="false" aria-labelledby="cookie-title" className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-3xl animate-fadeUp rounded-2xl bg-white p-5 shadow-lift ring-1 ring-line md:p-6">
      <div className="flex items-start gap-4">
        <span className="hidden h-10 w-10 shrink-0 place-items-center rounded-full bg-emerald-soft text-emerald-700 sm:grid">
          <Cookie className="h-5 w-5" aria-hidden />
        </span>
        <div className="flex-1">
          <h2 id="cookie-title" className="font-display font-bold text-ink">Your cookie preferences</h2>
          <p className="mt-1 text-sm leading-relaxed text-muted">
            We use strictly necessary cookies to run this website securely. With your consent, we would also like to use analytics and marketing cookies. See our{" "}
            <Link href="/legal/cookie-policy" className="font-semibold text-emerald-700 underline">Cookie Policy</Link>.
          </p>
          {custom && (
            <fieldset className="mt-4 grid gap-3 rounded-xl bg-surface p-4">
              <legend className="sr-only">Cookie categories</legend>
              <label className="flex items-start gap-3 text-sm">
                <input type="checkbox" checked disabled className="mt-0.5 h-4 w-4 accent-emerald" />
                <span><strong className="text-ink">Strictly necessary</strong> — security, session and load-balancing. Always on.</span>
              </label>
              <label className="flex items-start gap-3 text-sm">
                <input type="checkbox" checked={analytics} onChange={(e) => setAnalytics(e.target.checked)} className="mt-0.5 h-4 w-4 accent-emerald" />
                <span><strong className="text-ink">Analytics</strong> — help us understand how the site is used so we can improve it.</span>
              </label>
              <label className="flex items-start gap-3 text-sm">
                <input type="checkbox" checked={marketing} onChange={(e) => setMarketing(e.target.checked)} className="mt-0.5 h-4 w-4 accent-emerald" />
                <span><strong className="text-ink">Marketing</strong> — measure campaigns and show relevant content.</span>
              </label>
            </fieldset>
          )}
          <div className="mt-4 flex flex-wrap gap-2">
            <Button size="sm" onClick={() => save(true, true)}>Accept all</Button>
            <Button size="sm" variant="secondary" onClick={() => save(false, false)}>Reject non-essential</Button>
            {custom ? (
              <Button size="sm" variant="ghost" onClick={() => save(analytics, marketing)}>Save preferences</Button>
            ) : (
              <Button size="sm" variant="ghost" onClick={() => setCustom(true)}>Customise</Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function CookieSettingsLink() {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event(EVENT))} className="py-2 text-left underline hover:text-white">
      Cookie settings
    </button>
  );
}
