"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import SearchIcon from "@mui/icons-material/Search";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import AccountBalanceWalletOutlinedIcon from "@mui/icons-material/AccountBalanceWalletOutlined";
import AccessTimeOutlinedIcon from "@mui/icons-material/AccessTimeOutlined";
import AccountBalanceOutlinedIcon from "@mui/icons-material/AccountBalanceOutlined";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";
import AutoAwesomeOutlinedIcon from "@mui/icons-material/AutoAwesomeOutlined";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import BarChartOutlinedIcon from "@mui/icons-material/BarChartOutlined";
import AccountTreeOutlinedIcon from "@mui/icons-material/AccountTreeOutlined";
import FactCheckOutlinedIcon from "@mui/icons-material/FactCheckOutlined";
import BookmarkBorderOutlinedIcon from "@mui/icons-material/BookmarkBorderOutlined";
import SummarizeOutlinedIcon from "@mui/icons-material/SummarizeOutlined";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import Image from "next/image";
import { useState } from "react";
import type { ReactNode } from "react";

interface SubNavItem {
  label: string;
  href: string;
  icon: ReactNode;
}

const rmsSubNav: SubNavItem[] = [
  { label: "Dashboard", href: "/rms/dashboard", icon: <BarChartOutlinedIcon fontSize="small" /> },
  { label: "Disbursement", href: "/disbursement", icon: <AccountTreeOutlinedIcon fontSize="small" /> },
  { label: "Invoices", href: "/rms/invoices", icon: <FactCheckOutlinedIcon fontSize="small" /> },
  { label: "PO", href: "/rms/po", icon: <BookmarkBorderOutlinedIcon fontSize="small" /> },
  { label: "RMS Reports", href: "/rms/reports", icon: <SummarizeOutlinedIcon fontSize="small" /> },
];

const topNav = [
  { label: "Dashboard", href: "/dashboard", icon: <HomeOutlinedIcon fontSize="small" /> },
  { label: "Finance", href: "/finance", icon: <AccountBalanceWalletOutlinedIcon fontSize="small" /> },
  { label: "Sales CRM", href: "/sales-crm", icon: <AccessTimeOutlinedIcon fontSize="small" /> },
];

const bottomNav = [
  { label: "Compliance", href: "/compliance", icon: <VerifiedUserOutlinedIcon fontSize="small" /> },
  { label: "Vendors", href: "/vendors", icon: <GroupsOutlinedIcon fontSize="small" /> },
  { label: "AI Suite", href: "/ai-suite", icon: <AutoAwesomeOutlinedIcon fontSize="small" /> },
  { label: "Reports", href: "/reports", icon: <DescriptionOutlinedIcon fontSize="small" /> },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [rmsOpen, setRmsOpen] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  const isRmsActive = pathname.startsWith("/disbursement") || pathname.startsWith("/rms");
  const query = searchQuery.trim().toLowerCase();
  const filteredTopNav = query
    ? topNav.filter((item) => item.label.toLowerCase().includes(query))
    : topNav;
  const filteredRmsSubNav = query
    ? rmsSubNav.filter((item) => item.label.toLowerCase().includes(query))
    : rmsSubNav;
  const filteredBottomNav = query
    ? bottomNav.filter((item) => item.label.toLowerCase().includes(query))
    : bottomNav;
  const showRmsSection = !query || "rms".includes(query) || filteredRmsSubNav.length > 0;

  return (
    <aside className="hidden lg:flex w-[248px] shrink-0 flex-col bg-gradient-to-b from-sidebar-top to-sidebar-bottom text-white/80 h-screen sticky top-0">
      {/* Logo */}
      <div className="flex items-center gap-2 px-5 pt-6 pb-5">
        <span className="text-xl"><Image src="/Logo.png" alt="FinBowl" className="h-6 w-6" width={28} height={28} /></span>
        <span className="text-lg font-semibold text-white">FinBowl</span>
      </div>

      {/* Search */}
      <div className="px-4">
        <div className="flex items-center gap-2 rounded-lg bg-white/10 px-3 py-2 text-sm text-white/60">
          <SearchIcon fontSize="small" />
          <input
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search"
            className="min-w-0 flex-1 bg-transparent text-white outline-none placeholder:text-white/60"
          />
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1 text-sm">
        {filteredTopNav.map((item) => (
          <NavLink key={item.href} item={item} active={pathname === item.href} />
        ))}

        {/* RMS with submenu */}
        {showRmsSection && (
        <div>
          <button
            onClick={() => setRmsOpen((v) => !v)}
            className={`w-full flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors ${
              isRmsActive ? "bg-sidebar-active text-white" : "hover:bg-white/5 text-white/80"
            }`}
          >
            <AccountBalanceOutlinedIcon fontSize="small" />
            <span className="flex-1 text-left">RMS</span>
            <ExpandLessIcon
              fontSize="small"
              className={`transition-transform ${rmsOpen ? "" : "rotate-180"}`}
            />
          </button>
          {rmsOpen && (
            <div className="mt-1 ml-4 pl-3 border-l border-white/10 space-y-1">
              {filteredRmsSubNav.map((item) => (
                <NavLink key={item.href} item={item} active={pathname === item.href} compact />
              ))}
            </div>
          )}
        </div>
        )}

        {filteredBottomNav.map((item) => (
          <NavLink key={item.href} item={item} active={pathname === item.href} />
        ))}
      </nav>

      <div className="px-4 pb-5">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs text-white/60">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Version 1.0
        </span>
      </div>
    </aside>
  );
}

function NavLink({
  item,
  active,
  compact,
}: {
  item: SubNavItem;
  active: boolean;
  compact?: boolean;
}) {
  return (
    <Link
      href={item.href}
      className={`flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors ${
        compact ? "py-2 text-[13px]" : ""
      } ${
        active
          ? "bg-sidebar-active text-white"
          : "hover:bg-white/5 text-white/80"
      }`}
    >
      {item.icon}
      <span>{item.label}</span>
    </Link>
  );
}
