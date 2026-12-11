import { History } from "lucide-react";
import { EmptyState, Panel, PageTitle } from "@/components/dashboard/ui";

export default function Transactions() {
  return (
    <>
      <PageTitle title="Transaction History" intro="Deposits, withdrawals and internal transfers on your live accounts." />
      <Panel>
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead><tr><th>Date</th><th>Reference</th><th>Type</th><th>Method</th><th className="text-right">Amount</th><th>Status</th></tr></thead>
            <tbody />
          </table>
        </div>
        <div className="mt-4"><EmptyState icon={<History className="h-6 w-6" />} title="No transactions to display" /></div>
      </Panel>
    </>
  );
}
