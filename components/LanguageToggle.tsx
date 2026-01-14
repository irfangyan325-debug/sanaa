"use client";

import { Lang } from "@/data/translations";
import { Globe } from "lucide-react";

export function LanguageToggle({ lang }: { lang: Lang }) {
  const next = lang === "en" ? "ar" : "en";
  return (
    <a
      href={`/?lang=${next}`}
      className="inline-flex items-center gap-2 rounded-2xl border border-border bg-card px-3 py-2 text-sm hover:bg-muted transition"
      aria-label="Toggle language"
    >
      <Globe className="h-4 w-4" />
      <span className="font-semibold">{lang === "en" ? "AR" : "EN"}</span>
    </a>
  );
}
