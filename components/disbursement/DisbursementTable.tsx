"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import UnfoldMoreIcon from "@mui/icons-material/UnfoldMore";
import FilterListIcon from "@mui/icons-material/FilterList";
import ViewColumnOutlinedIcon from "@mui/icons-material/ViewColumnOutlined";
import StatusBadge from "@/components/ui/StatusBadge";
import Avatar from "@/components/ui/Avatar";
import { formatNumber, formatPercent } from "@/lib/format";
import type { DisbursementRow } from "@/data/disbursements";

export type DisbursementColumnKey =
  | "disbursementDate"
  | "loanId"
  | "status"
  | "applicantName"
  | "bankName"
  | "sanctionedAmt"
  | "verified"                 
  | "referralPct"
  | "creditExecutive"
  | "bankExecutive";

export const disbursementColumns: {
  key: DisbursementColumnKey;
  label: string;
}[] = [
  { key: "disbursementDate", label: "Disbursement Date" },
  { key: "loanId", label: "Loan ID" },
  { key: "status", label: "Status" },
  { key: "applicantName", label: "Applicant Name" },
  { key: "bankName", label: "Bank Name" },
  { key: "sanctionedAmt", label: "Sanctioned Amt" },
  { key: "verified", label: "Verified" },
  { key: "referralPct", label: "Referral %" },
  { key: "creditExecutive", label: "Credit Executive" },
  { key: "bankExecutive", label: "Bank Executive" },
];

export default function DisbursementTable({
  rows,
  visibleColumns,
  onColumnSettingsClick,
  columnPicker,
}: {
  rows: DisbursementRow[];
  visibleColumns?: DisbursementColumnKey[];
  onColumnSettingsClick?: () => void;
  columnPicker?: ReactNode;
}) {
  const activeColumns = visibleColumns ?? disbursementColumns.map((column) => column.key);
  const displayedColumns = disbursementColumns.filter((column) =>
    activeColumns.includes(column.key)
  );

  return (
    <div className="relative">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[#ECEAF4] text-left text-[#8B87A0]">
              <th className="w-10 px-3 py-3 bg-[#F9F5FF]/90">
                <input type="checkbox" className="rounded border-gray-300 accent-brand-purple" />
              </th>
              {displayedColumns.map((col) => (
                <th key={col.key} className="whitespace-nowrap px-3 py-3 font-medium bg-[#F9F5FF]/90">
                  <span className="inline-flex items-center gap-1">
                    {col.label}
                    <UnfoldMoreIcon sx={{ fontSize: 14 }} className="text-[#C6C3D8]" />
                    <FilterListIcon sx={{ fontSize: 13 }} className="text-[#C6C3D8]" />
                  </span>
                </th>
              ))}
              <th className="w-10 px-3 py-3 bg-[#F9F5FF]/90 text-right">
                <button
                  type="button"
                  onClick={onColumnSettingsClick}
                  className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-[#8B5CF6] text-brand-purple hover:bg-[#F3ECFF]"
                  aria-label="Choose table columns"
                >
                  <ViewColumnOutlinedIcon sx={{ fontSize: 16 }} />
                </button>
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr
                key={row.id}
                className="border-b border-[#F3F1F9] hover:bg-[#FAFAFD] transition-colors"
              >
                <td className="px-3 py-3.5">
                  <input type="checkbox" className="rounded border-gray-300 accent-brand-purple" />
                </td>
                {displayedColumns.map((column) => (
                  <td key={column.key} className="whitespace-nowrap px-3 py-3.5 text-[#3F3B54]">
                    {renderCell(column.key, row)}
                  </td>
                ))}
                <td className="px-3 py-3.5" />
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {columnPicker}
    </div>
  );
}

function renderCell(column: DisbursementColumnKey, row: DisbursementRow) {
  switch (column) {
    case "disbursementDate":
      return row.disbursementDate;
    case "loanId":
      return (
        <Link
          href={`/disbursement/${row.id}`}
          className="text-brand-purple font-medium hover:underline"
        >
          {row.loanId}
        </Link>
      );
    case "status":
      return <StatusBadge status={row.status} />;
    case "applicantName":
      return <span className="font-medium text-[#1E1B2E]">{row.applicantName}</span>;
    case "bankName":
      return row.bankName;
    case "sanctionedAmt":
      return formatNumber(row.sanctionedAmt);
    case "verified":
      return row.verified === null ? "--" : `₹${formatNumber(row.verified)}`;
    case "referralPct":
      return formatPercent(row.referralPct);
    case "creditExecutive":
      return (
        <span className="inline-flex items-center gap-2 text-[#3F3B54]">
          <Avatar name={row.creditExecutive} />
          {row.creditExecutive}
        </span>
      );
    case "bankExecutive":
      return (
        <span className="inline-flex items-center gap-2 text-[#3F3B54]">
          <Avatar name={row.bankExecutive} />
          {row.bankExecutive}
        </span>
      );
  }
}
