import { Panel, PageTitle } from "@/components/dashboard/ui";
import { ButtonLink } from "@/components/ui/Button";
import { requireUser } from "@/lib/auth";

export default async function Profile() {
  const user = await requireUser();
  return (
    <>
      <PageTitle title="Profile Settings" intro="Your personal details and security settings." />
      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title="Personal details">
          <dl className="grid gap-4 text-sm">
            {[["Full name", user.name], ["Email", user.email], ["Email verified", user.emailVerified ? "Yes" : "No"], ["Phone", user.phone ?? "—"], ["Country of residence", user.country ?? "—"], ["Member since", new Date(user.createdAt).toLocaleDateString("en-GB", { dateStyle: "long" })]].map(([k, v]) => (
              <div key={k} className="grid gap-0.5 sm:grid-cols-[160px_1fr] sm:gap-2"><dt className="text-muted">{k}</dt><dd className="break-words font-semibold text-ink [overflow-wrap:anywhere]">{v}</dd></div>
            ))}
          </dl>
          <p className="mt-5 text-xs text-muted">To change verified personal details, please contact support — we may need supporting documents.</p>
        </Panel>
        <Panel title="Security">
          <p className="text-sm text-muted">Change your password using a secure reset link sent to your email address.</p>
          <ButtonLink href="/forgot-password" variant="secondary" className="mt-4">Change password</ButtonLink>
          <p className="mt-6 text-sm text-muted">Two-factor authentication will be available at launch.</p>
        </Panel>
      </div>
    </>
  );
}
