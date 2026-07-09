import AppShell from "@/components/layout/AppShell";
import LoanDetailHeader from "@/components/loan/LoanDetailHeader";
import SectionTabs from "@/components/loan/SectionTabs";
import ApplicantInformation from "@/components/loan/ApplicantInformation";
import LoanDetailsSection from "@/components/loan/LoanDetailsSection";
import DisbursementsInformation from "@/components/loan/DisbursementsInformation";
import CommissionSection from "@/components/loan/CommissionSection";
import BrokerInformation from "@/components/loan/BrokerInformation";
import AdditionalInformation from "@/components/loan/AdditionalInformation";
import { loanDetail, loanDetailMismatch } from "@/data/loans";

export default async function LoanDetailPage({
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ mismatch?: string }>;
}) {
  const { mismatch } = await searchParams;
  const loan = mismatch ? loanDetailMismatch : loanDetail;

  return (
    <AppShell>
      <LoanDetailHeader loan={loan} />

      <div className="mt-6 flex flex-col lg:flex-row gap-6">
        <SectionTabs />

        <div className="flex-1 min-w-0 space-y-6">
          <ApplicantInformation applicants={loan.applicants} />
          <LoanDetailsSection details={loan.loanDetails} />
          <DisbursementsInformation disbursements={loan.disbursements} />
          <CommissionSection
            commission={loan.commission}
            totalCommission={loan.totalCommission}
          />
          <BrokerInformation
            brokers={loan.brokers}
            totalReferralFee={loan.totalReferralFee}
          />
          <AdditionalInformation notes={loan.notes} documents={loan.documents} />
        </div>
      </div>
    </AppShell>
  );
}
