"use client";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";

export function LogoutButton() {
  const router = useRouter();
  return (
    <button type="button" onClick={async () => { await fetch("/api/auth/logout", { method: "POST" }); router.replace("/login"); router.refresh(); }} className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-muted ring-1 ring-line hover:text-ink">
      <LogOut className="h-4 w-4" aria-hidden /> Log out
    </button>
  );
}
