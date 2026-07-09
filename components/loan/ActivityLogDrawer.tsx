"use client";

import CloseIcon from "@mui/icons-material/Close";
import Avatar from "@/components/ui/Avatar";
import StatusBadge from "@/components/ui/StatusBadge";
import type { ActivityLogEntry } from "@/data/loans";

export default function ActivityLogDrawer({
  open,
  onClose,
  entries,
}: {
  open: boolean;
  onClose: () => void;
  entries: ActivityLogEntry[];
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="absolute inset-0 bg-black/30"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className="relative h-full w-full max-w-md bg-white shadow-xl flex flex-col">
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#ECEAF4]">
          <h2 className="text-xl font-semibold text-[#1E1B2E]">Activity Log</h2>
          <button
            onClick={onClose}
            className="rounded-full p-1.5 hover:bg-[#F3F1F9] text-[#5B5772]"
            aria-label="Close"
          >
            <CloseIcon />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          {entries.map((entry) => (
            <div key={entry.id} className="pb-6 border-b border-[#F3F1F9] last:border-0">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Avatar name={entry.actor} size={36} />
                  <div>
                    <p className="text-[15px] font-medium text-[#1E1B2E]">{entry.action}</p>
                    <p className="text-sm text-[#8B87A0]">{entry.actor}</p>
                  </div>
                </div>
                <span className="text-xs text-[#8B87A0] whitespace-nowrap">
                  {entry.timestamp}
                </span>
              </div>

              {entry.change && (
                <div className="mt-3">
                  {entry.change.label && (
                    <p className="text-sm text-[#3F3B54] mb-2">{entry.change.label}</p>
                  )}
                  <div className="grid grid-cols-2 gap-3 rounded-lg border border-[#ECEAF4] bg-gray-50 p-3">
                    <div>
                      <p className="text-xs text-[#8B87A0] mb-1.5">From</p>
                      {entry.change.fromVariant === "badge" ? (
                        <StatusBadge status={entry.change.from} />
                      ) : (
                        <p className="text-sm font-medium text-[#1E1B2E]">{entry.change.from}</p>
                      )}
                    </div>
                    <div>
                      <p className="text-xs text-[#8B87A0] mb-1.5">To</p>
                      {entry.change.toVariant === "badge" ? (
                        <StatusBadge status={entry.change.to} />
                      ) : (
                        <p className="text-sm font-medium text-[#C8930A]">{entry.change.to}</p>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </aside>
    </div>
  );
}
