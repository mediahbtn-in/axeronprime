import { FlaskConical } from "lucide-react";

export function PreviewNotice({ children }: { children?: React.ReactNode }) {
  return (
    <div className="mb-6 flex gap-3 rounded-xl bg-amber-50 p-4 text-sm text-amber-900 ring-1 ring-amber-200" role="note">
      <FlaskConical className="h-5 w-5 shrink-0" aria-hidden />
      <p>
        <strong>Preview mode.</strong> The authentication service is not connected, so no account data is stored and no emails are sent.{" "}
        {children}
      </p>
    </div>
  );
}
