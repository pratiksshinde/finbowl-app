import type { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
  icon?: ReactNode;
  children: ReactNode;
}

export default function Button({
  variant = "secondary",
  icon,
  children,
  className = "",
  ...rest
}: ButtonProps) {
  const base =
    "inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors";
  const styles =
    variant === "primary"
      ? "bg-brand-purple text-white hover:bg-brand-purple-dark"
      : "border border-[#E4E1F0] text-[#3F3B54] bg-white hover:bg-[#F7F6FC]";

  return (
    <button className={`${base} ${styles} ${className}`} {...rest}>
      {icon}
      {children}
    </button>
  );
}
