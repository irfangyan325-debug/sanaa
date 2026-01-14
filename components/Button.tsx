import { cn } from "@/lib/cn";
import * as React from "react";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "ghost";
};

export function Button({ className, variant = "primary", ...props }: Props) {
  const base =
    "inline-flex items-center justify-center rounded-2xl px-5 py-3 text-sm font-semibold transition shadow-soft active:scale-[0.99]";
  const styles =
    variant === "primary"
      ? "bg-primary text-primaryFg hover:opacity-90"
      : "bg-transparent text-fg hover:bg-muted border border-border shadow-none";
  return <button className={cn(base, styles, className)} {...props} />;
}
