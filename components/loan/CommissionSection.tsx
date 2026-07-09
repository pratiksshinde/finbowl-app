import ShareOutlinedIcon from "@mui/icons-material/ShareOutlined";
import UnfoldMoreIcon from "@mui/icons-material/UnfoldMore";
import SectionCard from "@/components/ui/SectionCard";
import StatusBadge from "@/components/ui/StatusBadge";
import { formatINR, formatPercent } from "@/lib/format";
import type { CommissionRow } from "@/data/loans";

const headers = [
  "Party Name (Used Code)",
  "Sub-Code Commission (Net)%",
  "Gross Commission %",
  "Commission Amount",
  "Invoice No",
  "Invoice Status",
];

export default function CommissionSection({
  commission,
  totalCommission,
}: {
  commission: CommissionRow[];
  totalCommission: number;
}) {
  return (
    <SectionCard
      id="commission"
      icon={<ShareOutlinedIcon fontSize="small" />}
      title="Commission"
      badge={
        <span className="inline-flex items-center rounded-full bg-[#E7F7EE] px-3 py-1 text-xs font-medium text-[#17A460]">
          Total Commission : {formatINR(totalCommission)}
        </span>
      }
    >
      <div className="overflow-x-auto rounded-lg border border-[#F3F1F9]">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-[#FAFAFD] text-left text-[#8B87A0]">
              {headers.map((h) => (
                <th key={h} className="whitespace-nowrap px-4 py-3 font-medium bg-[#F9F5FF]/90">
                  <span className="inline-flex items-center gap-1">
                    {h}
                    <UnfoldMoreIcon sx={{ fontSize: 14 }} className="text-[#C6C3D8]" />
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {commission.map((row, i) => (
              <tr key={i} className="border-t border-[#F3F1F9]">
                <td className="whitespace-nowrap px-4 py-3.5 text-[#1E1B2E] font-medium">
                  {row.partyName}
                </td>
                <td className="whitespace-nowrap px-4 py-3.5 text-[#3F3B54]">
                  {formatPercent(row.subCodeCommissionPct)}
                </td>
                <td className="whitespace-nowrap px-4 py-3.5 text-[#3F3B54]">
                  {formatPercent(row.grossCommissionPct)}
                </td>
                <td className="whitespace-nowrap px-4 py-3.5 font-medium text-[#17A460]">
                  {formatINR(row.commissionAmount)}
                </td>
                <td className="whitespace-nowrap px-4 py-3.5 text-brand-blue font-medium">
                  {row.invoiceNo}
                </td>
                <td className="whitespace-nowrap px-4 py-3.5">
                  <StatusBadge status={row.invoiceStatus} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </SectionCard>
  );
}
