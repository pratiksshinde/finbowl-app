export interface Applicant {
  name: string;
  type: "Applicant" | "Co-Applicant";
  email: string;
  phone: string;
}

export interface LoanDisbursement {
  disbursementId: string;
  date: string;
  amount: number;
  verifiedAmount: number;
  utrNumber: string;
  tranche: string;
  status: string;
}

export interface CommissionRow {
  partyName: string;
  subCodeCommissionPct: number;
  grossCommissionPct: number;
  commissionAmount: number;
  invoiceNo: string;
  invoiceStatus: string;
}

export interface BrokerRow {
  brokerName: string;
  brokerCode: string;
  brokerType: string;
  brokerCommissionPct: number;
  referralFee: number;
  poNumber: string;
  poDate: string;
  poStatus: string;
}

export interface DocumentFile {
  name: string;
  size: string;
}

export interface ActivityLogEntry {
  id: string;
  action: string;
  actor: string;
  timestamp: string;
  change?: {
    label: string;
    from: string;
    to: string;
    fromVariant?: "badge" | "text";
    toVariant?: "badge" | "text";
  };
}

export interface LoanDetail {
  id: string;
  loanCode: string;
  applicantHeadline: string;
  status: string;
  loanType: string;
  summaryTiles: {
    totalSanctionedAmount: number;
    totalDisbursementAmount: number;
    commissionIncome: number;
    referralFee: number;
    netIncome: number;
  };
  applicants: Applicant[];
  loanDetails: {
    loanId: string;
    loanType: string;
    bank: string;
    stage: string;
    sanctionedDate: string;
    loanSanctionedAmount: number;
    verifiedSanctionedAmount: number;
    bankExecutiveName: string;
    creditExecutiveDetails: string;
    source: string;
  };
  disbursements: LoanDisbursement[];
  totalCommission: number;
  commission: CommissionRow[];
  totalReferralFee: number;
  brokers: BrokerRow[];
  notes: string;
  documents: DocumentFile[];
  activityLog: ActivityLogEntry[];
}

export const loanDetail: LoanDetail = {
  id: "2026-04892",
  loanCode: "Loan - 2026-04892",
  applicantHeadline: "Rahul Verma",
  status: "Processed",
  loanType: "Home Loan",
  summaryTiles: {
    totalSanctionedAmount: 480000.0,
    totalDisbursementAmount: 4275000.0,
    commissionIncome: 52450.0,
    referralFee: 18750.0,
    netIncome: 71200.0,
  },
  applicants: [
    {
      name: "Rahul Verma",
      type: "Applicant",
      email: "rahul.verma@gmail.com",
      phone: "+91 9876543210",
    },
    {
      name: "Priya Sharma",
      type: "Co-Applicant",
      email: "priya.sharma@gmail.com",
      phone: "+91 9123456789",
    },
    {
      name: "Neha Gupta",
      type: "Co-Applicant",
      email: "neha.gupta@gmail.com",
      phone: "+91 9988776655",
    },
  ],
  loanDetails: {
    loanId: "Loan - 2026-04892",
    loanType: "Home Loan",
    bank: "HDFC Bank - (Adyar Branch)",
    stage: "Lead",
    sanctionedDate: "22/11/2024",
    // Set both equal for the matched view; pass ?mismatch=1 to see the
    // discrepancy-highlighted state used elsewhere in the product.
    loanSanctionedAmount: 480000.0,
    verifiedSanctionedAmount: 480000.0,
    bankExecutiveName: "Amit Sharma",
    creditExecutiveDetails: "Preethi Sharma",
    source: "Ramesh Kumar",
  },
  disbursements: [
    {
      disbursementId: "DB002-24-1001",
      date: "22-11-2024",
      amount: 480000.0,
      verifiedAmount: 480000.0,
      utrNumber: "426715893247",
      tranche: "Full",
      status: "Processed",
    },
    {
      disbursementId: "DB002-24-1001",
      date: "23-11-2024",
      amount: 525000.0,
      verifiedAmount: 525000.0,
      utrNumber: "426715893248",
      tranche: "Full",
      status: "Processed",
    },
    {
      disbursementId: "DB002-24-1001",
      date: "24-11-2024",
      amount: 600000.0,
      verifiedAmount: 600000.0,
      utrNumber: "426715893249",
      tranche: "Full",
      status: "Processed",
    },
    {
      disbursementId: "DB002-24-1001",
      date: "25-11-2024",
      amount: 675000.0,
      verifiedAmount: 700000.0,
      utrNumber: "426715893250",
      tranche: "Full",
      status: "Processed",
    },
  ],
  totalCommission: 28640.0,
  commission: [
    {
      partyName: "Amit Sharma",
      subCodeCommissionPct: 0.75,
      grossCommissionPct: 0.75,
      commissionAmount: 3400.0,
      invoiceNo: "RMS-INV-2026-00156",
      invoiceStatus: "Paid",
    },
    {
      partyName: "Anjali Mehta",
      subCodeCommissionPct: 0.85,
      grossCommissionPct: 1.25,
      commissionAmount: 4200.0,
      invoiceNo: "RMS-INV-2026-00157",
      invoiceStatus: "Paid",
    },
    {
      partyName: "Ravi Kumar",
      subCodeCommissionPct: 0.9,
      grossCommissionPct: 1.5,
      commissionAmount: 5000.0,
      invoiceNo: "RMS-INV-2026-00158",
      invoiceStatus: "Paid",
    },
    {
      partyName: "Sneha Iyer",
      subCodeCommissionPct: 1.0,
      grossCommissionPct: 2.0,
      commissionAmount: 6300.0,
      invoiceNo: "RMS-INV-2026-00159",
      invoiceStatus: "Paid",
    },
  ],
  totalReferralFee: 8640,
  brokers: [
    {
      brokerName: "Amit Sharma",
      brokerCode: "CON-001",
      brokerType: "Aggregator",
      brokerCommissionPct: 0.75,
      referralFee: 3020.0,
      poNumber: "RMS-PO-2026-00089",
      poDate: "22-11-2024",
      poStatus: "Paid",
    },
    {
      brokerName: "Ravi Patel",
      brokerCode: "CON-002",
      brokerType: "Sub-connector",
      brokerCommissionPct: 0.85,
      referralFee: 2875.0,
      poNumber: "RMS-PO-2026-00090",
      poDate: "23-11-2024",
      poStatus: "Paid",
    },
    {
      brokerName: "Amit Sharma",
      brokerCode: "CON-001",
      brokerType: "Aggregator",
      brokerCommissionPct: 0.9,
      referralFee: 2980.0,
      poNumber: "RMS-PO-2026-00091",
      poDate: "24-11-2024",
      poStatus: "Paid",
    },
    {
      brokerName: "Sita Verma",
      brokerCode: "CON-003",
      brokerType: "Aggregator",
      brokerCommissionPct: 1.0,
      referralFee: 3150.0,
      poNumber: "RMS-PO-2026-00091",
      poDate: "24-11-2024",
      poStatus: "Paid",
    },
  ],
  notes:
    "Party applied for a home loan for property purchase in Chennai. Documents verified successFully and income proof has been submitted. Awaiting final bank approval and disbursement confirmation.",
  documents: [
    { name: "Invoices.pdf", size: "800 KB" },
    { name: "Invoices.pdf", size: "800 KB" },
    { name: "Invoices.pdf", size: "800 KB" },
    { name: "Invoices.pdf", size: "800 KB" },
  ],
  activityLog: [
    {
      id: "log-1",
      action: "Loan Created",
      actor: "Amit Sharma",
      timestamp: "20 May (9:20 AM)",
    },
    {
      id: "log-2",
      action: "Status Updated",
      actor: "Amit Sharma",
      timestamp: "20 May (9:20 AM)",
      change: {
        label: "",
        from: "Verified",
        to: "Processed",
        fromVariant: "badge",
        toVariant: "badge",
      },
    },
    {
      id: "log-3",
      action: "Updated",
      actor: "Amit Sharma",
      timestamp: "20 May (9:20 AM)",
      change: {
        label: "Disbursed Amount",
        from: "₹30,00,000.00",
        to: "₹31,00,000.00",
        fromVariant: "text",
        toVariant: "text",
      },
    },
  ],
};

// Alternate state used to demonstrate the sanctioned-amount mismatch
// highlighting (see the second Add Loan view-state screenshot).
export const loanDetailMismatch: LoanDetail = {
  ...loanDetail,
  loanDetails: {
    ...loanDetail.loanDetails,
    loanSanctionedAmount: 223000.0,
    verifiedSanctionedAmount: 480000.0,
  },
};
