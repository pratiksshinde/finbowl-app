"use client";

import KeyboardDoubleArrowLeftIcon from "@mui/icons-material/KeyboardDoubleArrowLeft";
import KeyboardDoubleArrowRightIcon from "@mui/icons-material/KeyboardDoubleArrowRight";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { useState } from "react";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  rowsPerPage: number;
  rowsPerPageOptions?: number[];
  onPageChange?: (page: number) => void;
  onRowsPerPageChange?: (rowsPerPage: number) => void;
}

export default function Pagination({
  currentPage,
  totalPages,
  rowsPerPage,
  rowsPerPageOptions = [5, 10, 15, 20],
  onPageChange,
  onRowsPerPageChange,
}: PaginationProps) {
  const [internalPage, setInternalPage] = useState(currentPage);
  const page = onPageChange ? currentPage : internalPage;
  const safeTotalPages = Math.max(totalPages, 1);

  const goToPage = (nextPage: number) => {
    const boundedPage = Math.min(Math.max(nextPage, 1), safeTotalPages);

    if (onPageChange) {
      onPageChange(boundedPage);
      return;
    }

    setInternalPage(boundedPage);
  };

  const pageButtons: (number | "...")[] = [];
  const visible = new Set([1, 2, 3, safeTotalPages - 1, safeTotalPages]);
  let lastShown = 0;
  for (let p = 1; p <= safeTotalPages; p++) {
    if (visible.has(p)) {
      pageButtons.push(p);
      lastShown = p;
    } else if (lastShown !== -1 && pageButtons[pageButtons.length - 1] !== "...") {
      pageButtons.push("...");
    }
  }

  return (
    <div className="flex items-center justify-between px-1 py-4 text-sm text-[#5B5772]">
      <div className="flex items-center gap-2">
        <span>Page</span>
        <span className="rounded-md border border-[#E4E1F0] px-2 py-1">{page}</span>
        <span>of {safeTotalPages}</span>
        <span className="ml-3">Rows per page</span>
        <label className="relative flex items-center rounded-md border border-[#E4E1F0]">
          <select
            value={rowsPerPage}
            onChange={(event) => onRowsPerPageChange?.(Number(event.target.value))}
            className="appearance-none bg-transparent py-1 pl-2 pr-7 text-sm text-[#5B5772] outline-none"
            aria-label="Rows per page"
          >
            {rowsPerPageOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <KeyboardArrowDownIcon
            sx={{ fontSize: 16 }}
            className="pointer-events-none absolute right-1.5"
          />
        </label>
      </div>

      <div className="flex items-center gap-1.5">
        <IconBtn onClick={() => goToPage(1)} disabled={page === 1}>
          <KeyboardDoubleArrowLeftIcon sx={{ fontSize: 18 }} />
        </IconBtn>
        <IconBtn onClick={() => goToPage(page - 1)} disabled={page === 1}>
          <ChevronLeftIcon sx={{ fontSize: 18 }} />
        </IconBtn>
        {pageButtons.map((p, idx) =>
          p === "..." ? (
            <span key={`ellipsis-${idx}`} className="px-1.5">
              ...
            </span>
          ) : (
            <button
              key={p}
              onClick={() => goToPage(p)}
              className={`h-8 w-8 rounded-md text-sm ${
                p === page
                  ? "bg-brand-purple text-white"
                  : "hover:bg-[#F3F1F9] text-[#3F3B54]"
              }`}
            >
              {p}
            </button>
          )
        )}
        <IconBtn onClick={() => goToPage(page + 1)} disabled={page === safeTotalPages}>
          <ChevronRightIcon sx={{ fontSize: 18 }} />
        </IconBtn>
        <IconBtn onClick={() => goToPage(safeTotalPages)} disabled={page === safeTotalPages}>
          <KeyboardDoubleArrowRightIcon sx={{ fontSize: 18 }} />
        </IconBtn>
      </div>
    </div>
  );
}

function IconBtn({
  children,
  disabled,
  onClick,
}: {
  children: React.ReactNode;
  disabled?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="h-8 w-8 rounded-md border border-[#E4E1F0] flex items-center justify-center text-[#5B5772] hover:bg-[#F3F1F9] disabled:cursor-not-allowed disabled:opacity-50"
    >
      {children}
    </button>
  );
}
