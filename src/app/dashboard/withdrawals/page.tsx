import Link from "next/link";
import { Lock } from "lucide-react";
import { EmptyState, Panel, PageTitle } from "@/components/dashboard/ui";

export default function Withdrawals() {
  return (
    <>
      <PageTitle title="Withdrawals" intro="Withdraw funds from your live trading account." />
      <Panel>
        <EmptyState icon={<Lock className="h-6 w-6" />} title="No withdrawable balance">
          Withdrawals become available once your live account is approved and funded. For security, funds are returned to the original funding source where possible. <Link href="/accounts#funding" className="font-semibold text-emerald-700">Learn more</Link>.
        </EmptyState>
      </Panel>
    </>
  );
}
