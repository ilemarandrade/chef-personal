import type { ElementType, ReactNode } from "react";

interface Props {
  as?: ElementType;
  variant?: "default" | "note" | "flat";
  className?: string;
  children: ReactNode;
  [key: string]: unknown;
}

const variants = {
  default: "bg-surface shadow-hard-md",
  note: "bg-surface-alt shadow-hard-sm",
  flat: "bg-surface",
};

export default function Panel({
  as: Tag = "section",
  variant = "default",
  className = "",
  children,
  ...rest
}: Props) {
  return (
    <Tag
      className={`min-w-0 border-3 border-line p-6 text-ink ${variants[variant]} ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}
