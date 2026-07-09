import Link from "next/link";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";

export interface Crumb {
  label: string;
  href?: string;
}

export default function Breadcrumb({ items }: { items: Crumb[] }) {
  return (
    <nav className="flex items-center gap-1.5 text-sm text-[#8B87A0]">
      {items.map((item, i) => {
        const isLast = i === items.length - 1;
        return (
          <span key={i} className="flex items-center gap-1.5">
            {item.href && !isLast ? (
              <Link href={item.href} className="hover:text-[#6C3FF2]">
                {item.label}
              </Link>
            ) : (
              <span className={isLast ? "text-[#6C3FF2] font-medium" : ""}>
                {item.label}
              </span>
            )}
            {!isLast && <NavigateNextIcon sx={{ fontSize: 16 }} />}
          </span>
        );
      })}
    </nav>
  );
}
