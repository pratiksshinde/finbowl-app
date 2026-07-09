import PeopleAltOutlinedIcon from "@mui/icons-material/PeopleAltOutlined";
import UnfoldMoreIcon from "@mui/icons-material/UnfoldMore";
import SectionCard from "@/components/ui/SectionCard";
import type { Applicant } from "@/data/loans";

const TYPE_STYLE: Record<string, string> = {
  Applicant: "bg-[#E7F7EE] text-[#17A460]",
  "Co-Applicant": "bg-[#EEF0F4] text-[#667085]",
};

export default function ApplicantInformation({
  applicants,
}: {
  applicants: Applicant[];
}) {
  const headers = ["Name", "Type", "Email ID", "Phone Number"];

  return (
    <SectionCard
      id="applicant-information"
      icon={<PeopleAltOutlinedIcon fontSize="small" />}
      title="Applicant Information"
    >
      <div className="overflow-x-auto rounded-lg border border-[#F3F1F9]">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-[#FAFAFD] text-left text-[#8B87A0]">
              {headers.map((h) => (
                <th key={h} className="whitespace-nowrap px-4 py-3 font-medium bg-[#F9F5FF]/90">
                  <span className="inline-flex items-center gap-1">
                    {h}
                    <UnfoldMoreIcon sx={{ fontSize: 14 }} className="text-[#C6C3D8]" />
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {applicants.map((a) => (
              <tr key={a.email} className="border-t border-[#F3F1F9]">
                <td className="whitespace-nowrap px-4 py-3.5 text-[#1E1B2E] font-medium">
                  {a.name}
                </td>
                <td className="whitespace-nowrap px-4 py-3.5">
                  <span
                    className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${TYPE_STYLE[a.type]}`}
                  >
                    {a.type}
                  </span>
                </td>
                <td className="whitespace-nowrap px-4 py-3.5 text-[#3F3B54]">{a.email}</td>
                <td className="whitespace-nowrap px-4 py-3.5 text-[#3F3B54]">{a.phone}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </SectionCard>
  );
}
