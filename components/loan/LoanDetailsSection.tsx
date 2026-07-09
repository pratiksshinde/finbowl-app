import CreditCardOutlinedIcon from "@mui/icons-material/CreditCardOutlined";
import SectionCard from "@/components/ui/SectionCard";
import { formatINR } from "@/lib/format";
import type { LoanDetail } from "@/data/loans";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-sm text-[#8B87A0]">{label}</p>
      <div className="mt-1 text-[15px] font-medium text-[#1E1B2E]">{children}</div>
    </div>
  );
}

export default function LoanDetailsSection({
  details,
}: {
  details: LoanDetail["loanDetails"];
}) {
  const isMatch = details.loanSanctionedAmount === details.verifiedSanctionedAmount;
  const amountColor = isMatch ? "text-[#17A460]" : "text-[#E1493C]";

  return (
    <SectionCard
      id="loan-details"
      icon={<CreditCardOutlinedIcon fontSize="small" />}
      title="Loan Details"
    >
      <div className="grid grid-cols-2 gap-y-6 gap-x-8 sm:grid-cols-4">
        <Field label="Loan ID">{details.loanId}</Field>
        <Field label="Loan Type">
          <span className="inline-flex rounded-full bg-[#F2ECFF] px-2.5 py-1 text-xs font-medium text-[#7C4DE0]">
            {details.loanType}
          </span>
        </Field>
        <Field label="Bank">{details.bank}</Field>
        <Field label="Stage">{details.stage}</Field>
      </div>

      <p className="mt-6 mb-4 text-sm font-semibold text-[#1E1B2E]">Sanction Details:</p>
      <div className="grid grid-cols-2 gap-y-6 gap-x-8 sm:grid-cols-4">
        <Field label="Sanctioned Date">{details.sanctionedDate}</Field>
        <Field label="Loan Sanctioned Amount">
          <span className={amountColor}>{formatINR(details.loanSanctionedAmount)}</span>
        </Field>
        <Field label="Verified Sanctioned  Amount">
          <span className={amountColor}>{formatINR(details.verifiedSanctionedAmount)}</span>
        </Field>
      </div>

      <p className="mt-6 mb-4 text-sm font-semibold text-[#1E1B2E]">Team Details:</p>
      <div className="grid grid-cols-2 gap-y-6 gap-x-8 sm:grid-cols-4">
        <Field label="Bank Executive Name">{details.bankExecutiveName}</Field>
        <Field label="Credit Executive Details">{details.creditExecutiveDetails}</Field>
        <Field label="Source">{details.source}</Field>
      </div>
    </SectionCard>
  );
}
