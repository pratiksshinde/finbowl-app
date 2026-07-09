import GroupOutlinedIcon from "@mui/icons-material/GroupOutlined";
import UnfoldMoreIcon from "@mui/icons-material/UnfoldMore";
import SectionCard from "@/components/ui/SectionCard";
import StatusBadge from "@/components/ui/StatusBadge";
import { formatINR, formatPercent } from "@/lib/format";
import type { BrokerRow } from "@/data/loans";

const headers = [
  "Broker Name / Code",
  "Broker Commission %",
  "Referral Fee",
  "PO No & Date",
  "PO Status",
];

const TYPE_STYLE: Record<string, string> = {
  Aggregator: "bg-[#F2ECFF] text-[#7C4DE0]",
  "Sub-connector": "bg-[#E8F2FF] text-[#2F7FF0]",
};

export default function BrokerInformation({
  brokers,
  totalReferralFee,
}: {
  brokers: BrokerRow[];
  totalReferralFee: number;
}) {
  return (
    <SectionCard
      id="broker-information"
      icon={<GroupOutlinedIcon fontSize="small" />}
      title="Broker Infromation"
      badge={
        <span className="inline-flex items-center rounded-full bg-[#FDEDEA] px-3 py-1 text-xs font-medium text-[#E1493C]">
          Total Referral Fee: {formatINR(totalReferralFee, false)}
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
            {brokers.map((b, i) => (
              <tr key={i} className="border-t border-[#F3F1F9] align-top">
                <td className="whitespace-nowrap px-4 py-3.5">
                  <p className="text-[#1E1B2E] font-medium">{b.brokerName}</p>
                  <div className="mt-1 flex items-center gap-2">
                    <span className="text-xs text-[#8B87A0]">{b.brokerCode}</span>
                    <span
                      className={`inline-flex rounded-full px-2 py-0.5 text-[11px] font-medium ${TYPE_STYLE[b.brokerType] ?? "bg-gray-100 text-gray-600"}`}
                    >
                      {b.brokerType}
                    </span>
                  </div>
                </td>
                <td className="whitespace-nowrap px-4 py-3.5 text-[#3F3B54]">
                  {formatPercent(b.brokerCommissionPct)}
                </td>
                <td className="whitespace-nowrap px-4 py-3.5 font-medium text-[#1E1B2E]">
                  {formatINR(b.referralFee)}
                </td>
                <td className="whitespace-nowrap px-4 py-3.5">
                  <span className="inline-flex items-center gap-2">
                    <span className="text-brand-purple font-medium">{b.poNumber}</span>
                    <span className="text-[#8B87A0] text-xs">{b.poDate}</span>
                  </span>
                </td>
                <td className="whitespace-nowrap px-4 py-3.5">
                  <StatusBadge status={b.poStatus} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </SectionCard>
  );
}
