"use client";

import { useState } from "react";

const tabs = [
  { id: "applicant-information", label: "Applicant Information" },
  { id: "loan-details", label: "Loan Details" },
  { id: "disbursements-information", label: "Disbursements Information" },
  { id: "commission", label: "Commission" },
  { id: "broker-information", label: "Broker Infromation" },
  { id: "additional-information", label: "Additional Information" },
];

export default function SectionTabs() {
  const [active, setActive] = useState(tabs[0].id);

  const handleClick = (id: string) => {
    setActive(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <nav className="w-full lg:w-[220px] shrink-0 space-y-1 text-sm">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => handleClick(tab.id)}
          className={`block w-full text-left rounded-lg px-2 py-2 transition-colors ${
            active === tab.id
              ? "text-brand-purple font-medium"
              : "text-[#5B5772] hover:text-[#1E1B2E]"
          }`}
        >
          {tab.label}
        </button>
      ))}
    </nav>
  );
}
