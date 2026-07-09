import StatCard from "@/components/ui/StatCard";
import type { disbursementStats } from "@/data/disbursements";

export default function DisbursementStats({
  stats,
}: {
  stats: typeof disbursementStats;
}) {
  return (
    <div className="flex flex-wrap gap-4">
      {stats.map((stat) => (
        <StatCard key={stat.label} label={stat.label} value={stat.value} />
      ))}
    </div>
  );
}
