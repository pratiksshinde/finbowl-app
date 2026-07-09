import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord";

type StatusKey =
  | "Draft"
  | "Submitted"
  | "Verified"
  | "Processed"
  | "Audited"
  | "Paid"
  | string;

const STATUS_STYLES: Record<
  string,
  { bg: string; fg: string; dot: string; border: string }
> = {
  Draft: { bg: "bg-[#EEF0F4]", fg: "text-[#667085]", dot: "text-[#667085]", border: "border-[#667085]" },
  Submitted: {
    bg: "bg-[#F0FDF4]",
    fg: "text-[#17A460]",
    dot: "text-[#17A460]",
    border: "border-[#17A460]",
  },
  Verified: { bg: "bg-[#E8F2FF]", fg: "text-[#2F7FF0]", dot: "text-[#2F7FF0]", border: "border-[#2F7FF0]" },
  Processed: {
    bg: "bg-[#F0F9FF]",
    fg: "text-[#C8930A]",
    dot: "text-[#C8930A]",
    border: "border-[#C8930A]",
  },
  Audited: { bg: "bg-[#F9F5FF]", fg: "text-[#7C4DE0]", dot: "text-[#7C4DE0]", border: "border-[#7C4DE0]" },
  Paid: { bg: "bg-[#F0FDF4]", fg: "text-[#17A460]", dot: "text-[#17A460]", border: "border-[#17A460]" },
};

export default function StatusBadge({ status }: { status: StatusKey }) {
  const style = STATUS_STYLES[status] ?? {
    bg: "bg-gray-100",
    fg: "text-gray-600",
    dot: "text-gray-500",
    border: "border-gray-300",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${style.bg} ${style.fg} ${style.border}`}
    >
      <FiberManualRecordIcon className={`${style.dot}`} sx={{ fontSize: 8 }} />
      {status}
    </span>
  );
}
