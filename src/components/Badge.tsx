import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface BadgeProps {
  variant?: "sale" | "new" | "best-seller";
  children: ReactNode;
  className?: string;
}

const styles = {
  sale: "bg-sale text-white",
  new: "bg-new text-white",
  "best-seller": "bg-best-seller text-white",
};

export default function Badge({ variant = "new", children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider rounded-full",
        styles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
