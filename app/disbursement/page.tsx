"use client";

import { useMemo, useState } from "react";
import AppShell from "@/components/layout/AppShell";
import Breadcrumb from "@/components/ui/Breadcrumb";
import Button from "@/components/ui/Button";
import DisbursementStats from "@/components/disbursement/DisbursementStats";
import DisbursementTable, {
  disbursementColumns,
  type DisbursementColumnKey,
} from "@/components/disbursement/DisbursementTable";
import Pagination from "@/components/ui/Pagination";
import { disbursementRows, disbursementStats } from "@/data/disbursements";
import HistoryOutlinedIcon from "@mui/icons-material/HistoryOutlined";
import FileUploadOutlinedIcon from "@mui/icons-material/FileUploadOutlined";
import AddIcon from "@mui/icons-material/Add";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import SearchIcon from "@mui/icons-material/Search";
import FileDownloadOutlinedIcon from "@mui/icons-material/FileDownloadOutlined";
import CloseIcon from "@mui/icons-material/Close";

const rowsPerPageOptions = [5, 10, 15, 20];
const allColumnKeys = disbursementColumns.map((column) => column.key);
const defaultDraftColumns: DisbursementColumnKey[] = [
  "disbursementDate",
  "loanId",
  "applicantName",
  "bankName",
];
const initialSavedViewOptions = [
  "My Loan View",
  "Priority Loans",
  "Submitted Loans",
  "Draft Applications",
];
const columnPickerOptions: {
  key: DisbursementColumnKey | "loanType" | "disbursedAmt" | "balancedAmt";
  label: string;
}[] = [
  { key: "disbursementDate", label: "Disbursement Date" },
  { key: "loanId", label: "Loan ID" },
  { key: "applicantName", label: "Applicant Name" },
  { key: "bankName", label: "Bank Name" },
  { key: "loanType", label: "Loan Type" },
  { key: "status", label: "Status" },
  { key: "sanctionedAmt", label: "Sanctioned Amt" },
  { key: "disbursedAmt", label: "Disbursed Amt" },
  { key: "balancedAmt", label: "Balanced Amt" },
  { key: "verified", label: "Verified" },
];

export default function DisbursementListPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [savedViewOpen, setSavedViewOpen] = useState(false);
  const [savedViews, setSavedViews] = useState(initialSavedViewOptions);
  const [selectedSavedView, setSelectedSavedView] = useState("My Loan View");
  const [columnPickerOpen, setColumnPickerOpen] = useState(false);
  const [draftColumns, setDraftColumns] = useState<DisbursementColumnKey[]>(defaultDraftColumns);
  const [visibleColumns, setVisibleColumns] = useState<DisbursementColumnKey[]>(allColumnKeys);
  const [createViewOpen, setCreateViewOpen] = useState(false);
  const [viewName, setViewName] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const filteredRows = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    if (!query) return disbursementRows;

    return disbursementRows.filter((row) =>
      [
        row.disbursementDate,
        row.loanId,
        row.status,
        row.applicantName,
        row.bankName,
        row.sanctionedAmt,
        row.verified,
        row.referralPct,
        row.creditExecutive,
        row.bankExecutive,
      ]
        .join(" ")
        .toLowerCase()
        .includes(query)
    );
  }, [searchQuery]);
  const totalPages = Math.max(Math.ceil(filteredRows.length / rowsPerPage), 1);
  const paginatedRows = useMemo(() => {
    const start = (currentPage - 1) * rowsPerPage;

    return filteredRows.slice(start, start + rowsPerPage);
  }, [currentPage, filteredRows, rowsPerPage]);

  const handleRowsPerPageChange = (nextRowsPerPage: number) => {
    setRowsPerPage(nextRowsPerPage);
    setCurrentPage(1);
  };

  const toggleDraftColumn = (key: DisbursementColumnKey | string) => {
    if (!allColumnKeys.includes(key as DisbursementColumnKey)) return;

    setDraftColumns((current) =>
      current.includes(key as DisbursementColumnKey)
        ? current.filter((column) => column !== key)
        : [...current, key as DisbursementColumnKey]
    );
  };

  const applySavedView = () => {
    if (selectedSavedView === "My Loan View") {
      setVisibleColumns(allColumnKeys);
    } else if (selectedSavedView === "Submitted Loans") {
      setVisibleColumns(["loanId", "status", "applicantName", "bankName", "verified"]);
    } else {
      setVisibleColumns(["disbursementDate", "loanId", "applicantName", "bankName"]);
    }

    setSavedViewOpen(false);
  };

  const createCustomView = () => {
    const trimmedName = viewName.trim();

    if (trimmedName && !savedViews.includes(trimmedName)) {
      setSavedViews((views) => [...views, trimmedName]);
    }

    if (trimmedName) {
      setSelectedSavedView(trimmedName);
    }

    setVisibleColumns(draftColumns.length ? draftColumns : allColumnKeys);
    setCreateViewOpen(false);
    setColumnPickerOpen(false);
    setViewName("");
  };

  return (
    <AppShell>
      <div className="flex items-start justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-[#1E1B2E]">Disbursement</h1>
          <div className="mt-1">
            <Breadcrumb
              items={[
                { label: "RMS", href: "/rms/dashboard" },
                { label: "Disbursement" },
              ]}
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Button icon={<HistoryOutlinedIcon sx={{ fontSize: 18 }} />}>Activity</Button>
          <Button icon={<FileUploadOutlinedIcon sx={{ fontSize: 18 }} />}>Import Excel</Button>
          <Button
            variant="primary"
            icon={<AddIcon sx={{ fontSize: 18 }} />}
          >
            Add Disbursement
            <KeyboardArrowDownIcon sx={{ fontSize: 18 }} />
          </Button>
        </div>
      </div>

      <div className="mb-6">
        <DisbursementStats stats={disbursementStats} />
      </div>

      <div className="relative rounded-xl border border-[#ECEAF4] bg-white">
        <div className="flex items-center justify-between gap-4 border-b border-[#ECEAF4] px-4 py-3">
          <div className="flex w-full max-w-xs items-center gap-2 rounded-lg border border-[#E4E1F0] px-3 py-2 text-sm text-[#8B87A0]">
            <SearchIcon sx={{ fontSize: 18 }} />
            <input
              value={searchQuery}
              onChange={(event) => {
                setSearchQuery(event.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search for Disbursement"
              className="min-w-0 flex-1 bg-transparent text-[#3F3B54] outline-none placeholder:text-[#8B87A0]"
            />
            <span className="ml-auto text-xs rounded border border-[#E4E1F0] px-1.5 py-0.5">
              K
            </span>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Button
                onClick={() => {
                  setSavedViewOpen((open) => !open);
                  setColumnPickerOpen(false);
                }}
                className={savedViewOpen ? "ring-2 ring-[#A477FF]" : ""}
              >
                Saved View
                <KeyboardArrowDownIcon sx={{ fontSize: 18 }} />
              </Button>
              {savedViewOpen && (
                <SavedViewMenu
                  views={savedViews}
                  selectedView={selectedSavedView}
                  onSelectView={setSelectedSavedView}
                  onApply={applySavedView}
                  onCancel={() => setSavedViewOpen(false)}
                />
              )}
            </div>
            <Button icon={<FileDownloadOutlinedIcon sx={{ fontSize: 18 }} />}>
              Export All
              <KeyboardArrowDownIcon sx={{ fontSize: 18 }} />
            </Button>
          </div>
        </div>

        <DisbursementTable
          rows={paginatedRows}
          visibleColumns={visibleColumns}
          onColumnSettingsClick={() => {
            setColumnPickerOpen((open) => !open);
            setSavedViewOpen(false);
          }}
          columnPicker={
            columnPickerOpen ? (
              <ColumnPicker
                selectedColumns={draftColumns}
                onToggleColumn={toggleDraftColumn}
                onSaveView={() => setCreateViewOpen(true)}
                onCancel={() => setColumnPickerOpen(false)}
              />
            ) : null
          }
        />

        <div className="px-4">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            rowsPerPage={rowsPerPage}
            rowsPerPageOptions={rowsPerPageOptions}
            onPageChange={setCurrentPage}
            onRowsPerPageChange={handleRowsPerPageChange}
          />
        </div>
      </div>

      {createViewOpen && (
        <CreateViewModal
          viewName={viewName}
          onViewNameChange={setViewName}
          onClose={() => setCreateViewOpen(false)}
          onCreate={createCustomView}
        />
      )}
    </AppShell>
  );
}

function SavedViewMenu({
  views,
  selectedView,
  onSelectView,
  onApply,
  onCancel,
}: {
  views: string[];
  selectedView: string;
  onSelectView: (view: string) => void;
  onApply: () => void;
  onCancel: () => void;
}) {
  return (
    <div className="absolute right-0 top-full z-30 mt-1 w-[260px] overflow-hidden rounded-lg border border-[#E4E1F0] bg-white text-sm shadow-lg">
      <div className="px-3 py-3">
        {views.map((view) => (
          <label
            key={view}
            className="flex cursor-pointer items-center gap-2.5 rounded-md py-2 text-[#3F3B54]"
          >
            <input
              type="radio"
              name="saved-view"
              checked={selectedView === view}
              onChange={() => onSelectView(view)}
              className="h-4 w-4 accent-brand-purple"
            />
            <span className="flex-1">{view}</span>
            {view === "My Loan View" && (
              <span className="rounded-md border border-[#E4E1F0] px-2 py-1 text-xs font-medium text-[#3F3B54]">
                Default View
              </span>
            )}
          </label>
        ))}
      </div>
      <div className="flex items-center gap-3 border-t border-[#ECEAF4] px-3 py-2.5">
        <button
          type="button"
          onClick={onApply}
          className="h-8 flex-1 rounded-md bg-brand-purple text-sm font-medium text-white hover:bg-brand-purple-dark"
        >
          Apply
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="h-8 flex-1 rounded-md text-sm font-medium text-[#3F3B54] hover:bg-[#F7F6FC]"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

function ColumnPicker({
  selectedColumns,
  onToggleColumn,
  onSaveView,
  onCancel,
}: {
  selectedColumns: DisbursementColumnKey[];
  onToggleColumn: (key: DisbursementColumnKey | string) => void;
  onSaveView: () => void;
  onCancel: () => void;
}) {
  const [columnSearchQuery, setColumnSearchQuery] = useState("");
  const filteredOptions = columnPickerOptions.filter((option) =>
    option.label.toLowerCase().includes(columnSearchQuery.trim().toLowerCase())
  );

  return (
    <div className="absolute right-3 top-12 z-20 w-[274px] overflow-hidden rounded-lg border border-[#E4E1F0] bg-white text-sm shadow-lg">
      <div className="border-b border-[#ECEAF4] p-2">
        <div className="flex items-center gap-2 rounded-lg border border-[#E4E1F0] px-3 py-2 text-[#8B87A0]">
          <SearchIcon sx={{ fontSize: 17 }} />
          <input
            value={columnSearchQuery}
            onChange={(event) => setColumnSearchQuery(event.target.value)}
            placeholder="Search for Loans"
            className="min-w-0 flex-1 bg-transparent text-[#3F3B54] outline-none placeholder:text-[#8B87A0]"
          />
        </div>
      </div>
      <div className="max-h-[430px] overflow-y-auto px-3 py-2">
        {filteredOptions.map((option) => (
          <label
            key={option.key}
            className="flex cursor-pointer items-center gap-2.5 py-2 text-[15px] font-medium text-[#3F3B54]"
          >
            <input
              type="checkbox"
              checked={selectedColumns.includes(option.key as DisbursementColumnKey)}
              onChange={() => onToggleColumn(option.key)}
              className="h-4 w-4 rounded border-gray-300 accent-brand-purple"
            />
            {option.label}
          </label>
        ))}
        {filteredOptions.length === 0 && (
          <p className="px-1 py-4 text-sm text-[#8B87A0]">No columns found</p>
        )}
      </div>
      <div className="flex items-center gap-3 border-t border-[#ECEAF4] px-3 py-3">
        <button
          type="button"
          onClick={onSaveView}
          className="h-9 flex-1 rounded-md bg-brand-purple text-sm font-medium text-white hover:bg-brand-purple-dark"
        >
          Save View
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="h-9 flex-1 rounded-md text-sm font-medium text-[#3F3B54] hover:bg-[#F7F6FC]"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

function CreateViewModal({
  viewName,
  onViewNameChange,
  onClose,
  onCreate,
}: {
  viewName: string;
  onViewNameChange: (value: string) => void;
  onClose: () => void;
  onCreate: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <div className="w-[426px] rounded-xl bg-white shadow-2xl">
        <div className="flex items-center justify-between px-6 pt-6">
          <h2 className="text-lg font-semibold text-[#1E1B2E]">Create Custom View</h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-1 text-[#8B87A0] hover:bg-[#F7F6FC]"
            aria-label="Close create view"
          >
            <CloseIcon sx={{ fontSize: 22 }} />
          </button>
        </div>
        <div className="px-6 pb-6 pt-4">
          <label className="text-xs font-semibold text-[#5B5772]">
            Enter View Name <span className="text-brand-purple">*</span>
          </label>
          <input
            value={viewName}
            onChange={(event) => onViewNameChange(event.target.value)}
            placeholder="Enter View Name"
            className="mt-2 h-10 w-full rounded-lg border border-[#D9D6E5] px-3 text-sm text-[#1E1B2E] outline-none focus:border-brand-purple"
            autoFocus
          />
        </div>
        <div className="flex items-center gap-3 border-t border-[#ECEAF4] px-6 py-5">
          <button
            type="button"
            onClick={onClose}
            className="h-11 flex-1 rounded-lg border border-[#D9D6E5] text-sm font-semibold text-[#3F3B54] hover:bg-[#F7F6FC]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onCreate}
            className="h-11 flex-1 rounded-lg bg-brand-purple text-sm font-semibold text-white hover:bg-brand-purple-dark"
          >
            Create View
          </button>
        </div>
      </div>
    </div>
  );
}
