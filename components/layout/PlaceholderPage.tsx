import AppShell from "@/components/layout/AppShell";

export default function PlaceholderPage({ title }: { title: string }) {
  return (
    <AppShell>
      <div className="flex h-[70vh] flex-col items-center justify-center rounded-xl border border-dashed border-[#E4E1F0] text-center">
        <h1 className="text-xl font-semibold text-[#1E1B2E]">{title}</h1>
        <p className="mt-2 text-sm text-[#8B87A0]">This section isn&apos;t built out yet.</p>
      </div>
    </AppShell>
  );
}
