"use client";
import { useState } from "react";
import type { FieldErrors } from "@/lib/validation";

export function useSubmit() {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  async function post<T = Record<string, unknown>>(url: string, body: unknown): Promise<(T & { ok: boolean }) | null> {
    setPending(true);
    setFormError(null);
    try {
      const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const j = await r.json().catch(() => ({ ok: false, error: "Unexpected response." }));
      if (!j.ok) {
        if (j.fieldErrors) setErrors(j.fieldErrors);
        if (j.error) setFormError(j.error);
      }
      return j;
    } catch {
      setFormError("Network error. Please check your connection and try again.");
      return null;
    } finally {
      setPending(false);
    }
  }
  return { errors, setErrors, formError, setFormError, pending, post };
}
