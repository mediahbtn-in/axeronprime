import { ContactForm } from "@/components/forms/ContactForm";
import { Panel, PageTitle } from "@/components/dashboard/ui";
import { company } from "@/content/site";

export default async function Support({ searchParams }: { searchParams: Promise<{ topic?: string }> }) {
  const { topic } = await searchParams;
  return (
    <>
      <PageTitle title="Support" intro="Our team is here to help." />
      <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <Panel title="Send a message"><ContactForm compact defaultTopic={topic ?? "accounts"} /></Panel>
        <Panel title="Other ways to reach us">
          <p className="text-sm text-muted">Email: <a className="font-semibold text-emerald-700" href={`mailto:${company.supportEmail}`}>{company.supportEmail}</a></p>
          <p className="mt-2 text-sm text-muted">Hours: {company.supportHours}</p>
        </Panel>
      </div>
    </>
  );
}
