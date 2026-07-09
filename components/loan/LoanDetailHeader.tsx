"use client";

import { useState } from "react";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import HistoryOutlinedIcon from "@mui/icons-material/HistoryOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import Button from "@/components/ui/Button";
import Breadcrumb from "@/components/ui/Breadcrumb";
import StatusBadge from "@/components/ui/StatusBadge";
import SummaryTiles from "@/components/loan/SummaryTiles";
import ActivityLogDrawer from "@/components/loan/ActivityLogDrawer";
import type { LoanDetail } from "@/data/loans";

export default function LoanDetailHeader({ loan }: { loan: LoanDetail }) {
  const [showTiles, setShowTiles] = useState(true);
  const [logOpen, setLogOpen] = useState(false);

  return (
    <>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-[#1E1B2E]">{loan.loanCode}</h1>
          <div className="mt-1">
            <Breadcrumb
              items={[
                { label: "RMS", href: "/rms/dashboard" },
                { label: "Disbursement", href: "/disbursement" },
                { label: loan.applicantHeadline },
              ]}
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Button icon={<Inventory2OutlinedIcon sx={{ fontSize: 18 }} />}>Archive</Button>
          <Button
            icon={<HistoryOutlinedIcon sx={{ fontSize: 18 }} />}
            onClick={() => setLogOpen(true)}
          >
            Activity Logs
          </Button>
          <Button variant="primary" icon={<EditOutlinedIcon sx={{ fontSize: 18 }} />}>
            Edit Loan
          </Button>
        </div>
      </div>

      <div className="mt-6 flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-semibold text-[#1E1B2E]">{loan.applicantHeadline}</h2>
            <StatusBadge status={loan.status} />
          </div>
          <p className="text-sm text-[#8B87A0] mt-0.5">{loan.loanType}</p>
        </div>

        <label className="flex items-center gap-2 text-sm text-[#3F3B54] cursor-pointer select-none">
          <span>Summary Tiles</span>
          <button
            role="switch"
            aria-checked={showTiles}
            onClick={() => setShowTiles((v) => !v)}
            className={`relative h-6 w-11 rounded-full transition-colors ${
              showTiles ? "bg-brand-purple" : "bg-gray-300"
            }`}
          >
            <span
              className={`absolute top-0.5 right-5 h-5 w-5 rounded-full bg-white transition-transform ${
                showTiles ? "translate-x-4" : "translate-x-0"
              }`}
            />
          </button>
        </label>
      </div>

      {showTiles && (
        <div className="mt-5">
          <SummaryTiles tiles={loan.summaryTiles} />
        </div>
      )}

      <ActivityLogDrawer
        open={logOpen}
        onClose={() => setLogOpen(false)}
        entries={loan.activityLog}
      />
    </>
  );
}
