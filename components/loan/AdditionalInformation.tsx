import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import FolderOutlinedIcon from "@mui/icons-material/FolderOutlined";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import SectionCard from "@/components/ui/SectionCard";
import type { DocumentFile } from "@/data/loans";

export default function AdditionalInformation({
  notes,
  documents,
}: {
  notes: string;
  documents: DocumentFile[];
}) {
  return (
    <div id="additional-information" className="space-y-6 scroll-mt-4">
      <SectionCard
        icon={<DescriptionOutlinedIcon fontSize="small" />}
        title="Notes / Additional Information"
      >
        <p className="text-sm leading-relaxed text-[#3F3B54]">{notes}</p>
      </SectionCard>

      <SectionCard icon={<FolderOutlinedIcon fontSize="small" />} title="Documents">
        <div className="flex flex-wrap gap-3">
          {documents.map((doc, i) => (
            <div
              key={i}
              className="flex items-center gap-3 rounded-lg border border-[#ECEAF4] px-4 py-3"
            >
              <PictureAsPdfIcon className="text-[#E1493C]" />
              <div>
                <p className="text-sm font-medium text-[#1E1B2E]">{doc.name}</p>
                <p className="text-xs text-[#8B87A0]">{doc.size}</p>
              </div>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
