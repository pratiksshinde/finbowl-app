"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

interface SectionCardProps {
  id?: string;
  icon: ReactNode;
  title: string;
  badge?: ReactNode;
  defaultOpen?: boolean;
  children: ReactNode;
}

export default function SectionCard({
  id,
  icon,
  title,
  badge,
  defaultOpen = true,
  children,
}: SectionCardProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <section
      id={id}
      className="rounded-xl border border-[#ECEAF4] bg-white overflow-hidden scroll-mt-4"
    >
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between px-5 py-4 text-left"
      >
        <span className="flex items-center gap-2 text-[15px] font-semibold text-[#1E1B2E]">
          <span className="text-[#6B6785]">{icon}</span>
          {title}
          {badge}
        </span>
        {open ? (
          <ExpandLessIcon className="text-[#8B87A0]" />
        ) : (
          <ExpandMoreIcon className="text-[#8B87A0]" />
        )}
      </button>
      {open && <div className="px-5 pb-5">{children}</div>}
    </section>
  );
}
