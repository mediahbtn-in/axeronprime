import type { Metadata } from "next";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { LogoutButton } from "@/components/dashboard/LogoutButton";
import { requireUser } from "@/lib/auth";

export const metadata: Metadata = { title: "Client Dashboard", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  return (
    <div className="min-h-screen bg-surface lg:flex">
      <Sidebar />
      <div className="min-w-0 flex-1">
        {user.mode === "preview" && (
          <div className="bg-amber-100 px-4 py-2 text-center text-xs font-semibold text-amber-900">
            PREVIEW MODE — authentication and trading back-office are not connected. No real accounts or funds exist.
          </div>
        )}
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-line bg-white px-4 py-4 sm:px-6">
          <div>
            <p className="text-xs text-muted">Signed in as</p>
            <p className="font-semibold text-ink [overflow-wrap:anywhere]">{user.name} <span className="font-normal text-muted">· {user.email}</span></p>
          </div>
          <LogoutButton />
        </header>
        <main id="main" className="p-4 sm:p-6 md:p-8">{children}</main>
      </div>
    </div>
  );
}
