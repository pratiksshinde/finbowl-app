import ShareOutlinedIcon from "@mui/icons-material/ShareOutlined";
import UnfoldMoreIcon from "@mui/icons-material/UnfoldMore";
import SectionCard from "@/components/ui/SectionCard";
import StatusBadge from "@/components/ui/StatusBadge";
import { formatINR } from "@/lib/format";
import type { LoanDisbursement } from "@/data/loans";

const headers = [
  "Disbursement ID",
  "Disbursement Date",
  "Disbursement Amount",
  "Verified Disbursement Amount",
  "UTR Number",
  "Tranche",
  "Disbursement Status",
];

export default function DisbursementsInformation({
  disbursements,
}: {
  disbursements: LoanDisbursement[];
}) {
  return (
    <SectionCard
      id="disbursements-information"
      icon={<ShareOutlinedIcon fontSize="small" />}
      title="Disbursements Information"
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
            {disbursements.map((d, i) => {
              const isMatch = d.amount === d.verifiedAmount;
              const color = isMatch ? "text-[#17A460]" : "text-[#E1493C]";
              return (
                <tr key={i} className="border-t border-[#F3F1F9]">
                  <td className="whitespace-nowrap px-4 py-3.5 text-[#1E1B2E] font-medium">
                    {d.disbursementId}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5 text-[#3F3B54]">{d.date}</td>
                  <td className={`whitespace-nowrap px-4 py-3.5 font-medium ${color}`}>
                    {formatINR(d.amount)}
                  </td>
                  <td className={`whitespace-nowrap px-4 py-3.5 font-medium ${color}`}>
                    {formatINR(d.verifiedAmount)}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5 text-[#3F3B54]">
                    {d.utrNumber}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5 text-[#3F3B54]">
                    {d.tranche}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5">
                    <StatusBadge status={d.status} />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </SectionCard>
  );
}
