interface StatCardProps {
  label: string;
  value: string;
  highlight?: boolean;
}

export default function StatCard({ label, value, highlight }: StatCardProps) {
  return (
    <div
      className={`flex-1 min-w-fit rounded-xl border px-5 py-4 items-center justify-center align-middle ${
        highlight
          ? "bg-[#E9FBF1] border-[#C7F2DA]"
          : "bg-white border-[#ECEAF4]"
      }`}
    >
      <p className="text-sm text-[#6B7280] whitespace-nowrap">{label}</p>
      <p
        className={`mt-2 text-2xl font-semibold ${
          highlight ? "text-[#17A460]" : "text-[#1E1B2E]"
        }`}
      >
        {value}
      </p>
    </div>
  );
}
