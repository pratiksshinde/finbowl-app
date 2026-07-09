import { formatINR } from "@/lib/format";
import type { LoanDetail } from "@/data/loans";

export default function SummaryTiles({
  tiles,
}: {
  tiles: LoanDetail["summaryTiles"];
}) {
  const items = [
    { label: "Total Sanctioned Amount", value: tiles.totalSanctionedAmount },
    { label: "Total Disbursement Amount", value: tiles.totalDisbursementAmount },
    { label: "Commission Income", value: tiles.commissionIncome },
    { label: "Referral Fee", value: tiles.referralFee },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
      {items.map((item) => (
        <div
          key={item.label}
          className="rounded-xl border border-[#ECEAF4] bg-white px-5 py-4"
        >
          <p className="text-sm text-[#6B7280]">{item.label}</p>
          <p className="mt-2 text-xl font-semibold text-[#1E1B2E]">
            {formatINR(item.value)}
          </p>
        </div>
      ))}
      <div className="rounded-xl border border-[#C7F2DA] bg-[#E9FBF1] px-5 py-4">
        <p className="text-sm text-[#348A5E]">Net Income</p>
        <p className="mt-2 text-xl font-semibold text-[#17A460]">
          {formatINR(tiles.netIncome)}
        </p>
      </div>
    </div>
  );
}
