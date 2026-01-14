import { site } from "@/data/site";
import { MessageCircle } from "lucide-react";

export function WhatsAppFloat() {
  const wa = site.whatsapp.replace("+", "");
  const url = `https://wa.me/${wa}?text=${encodeURIComponent("Hello SANAA! I want to order / stitching inquiry.")}`;
  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-2xl bg-primary px-4 py-3 text-primaryFg shadow-soft hover:opacity-90"
      aria-label="WhatsApp"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="text-sm font-semibold">WhatsApp</span>
    </a>
  );
}
