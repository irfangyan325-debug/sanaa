import Image from "next/image";
import Link from "next/link";
import { dresses, DressCategory } from "@/data/dresses";
import { Lang, t } from "@/data/translations";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SectionTitle } from "@/components/SectionTitle";
import { Badge } from "@/components/Badge";

function getLang(searchParams: Record<string, string | string[] | undefined>): Lang {
  const raw = searchParams.lang;
  const v = Array.isArray(raw) ? raw[0] : raw;
  return v === "ar" ? "ar" : "en";
}
function getFilter(searchParams: Record<string, string | string[] | undefined>): DressCategory | "all" {
  const raw = searchParams.cat;
  const v = Array.isArray(raw) ? raw[0] : raw;
  if (v === "abaya" || v === "kaftan" || v === "jalabiya" || v === "evening") return v;
  return "all";
}

export default function DressesPage({ searchParams }: { searchParams: Record<string, string | string[] | undefined> }) {
  const lang = getLang(searchParams);
  const tr = t[lang];
  const dir = lang === "ar" ? "rtl" : "ltr";
  const filter = getFilter(searchParams);

  const list = filter === "all" ? dresses : dresses.filter((d) => d.category === filter);

  const filters: { key: "all" | DressCategory; label: string }[] = [
    { key: "all", label: tr.dresses.all },
    { key: "abaya", label: tr.dresses.abaya },
    { key: "kaftan", label: tr.dresses.kaftan },
    { key: "jalabiya", label: tr.dresses.jalabiya },
    { key: "evening", label: tr.dresses.evening },
  ];

  return (
    <div dir={dir} className="min-h-screen bg-elegant">
      <Navbar lang={lang} />
      <main className="container pt-10">
        <SectionTitle title={tr.dresses.title} subtitle={tr.dresses.subtitle} />

        <div className="flex flex-wrap items-center gap-2 mb-6">
          <span className="text-sm font-semibold text-black/70">{tr.dresses.filterLabel}:</span>
          {filters.map((f) => {
            const active = f.key === filter;
            return (
              <Link key={f.key} href={`/dresses?lang=${lang}${f.key === "all" ? "" : `&cat=${f.key}`}`}>
                <Badge className={active ? "border-transparent bg-primary text-white" : ""}>{f.label}</Badge>
              </Link>
            );
          })}
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((d) => (
            <Link
              key={d.slug}
              href={`/dresses/${d.slug}?lang=${lang}`}
              className="group rounded-3xl overflow-hidden border border-border bg-card shadow-soft"
            >
              <div className="relative aspect-[4/5]">
                <Image src={d.image} alt={d.name} fill className="object-cover group-hover:scale-[1.03] transition" />
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="font-extrabold">{lang === "ar" ? d.nameAr : d.name}</div>
                    <div className="text-xs text-black/60 mt-1">{d.category}</div>
                  </div>
                  <div className="text-sm font-semibold text-primary">AED {d.priceFromAED}</div>
                </div>
                <p className="mt-2 text-sm text-black/60 line-clamp-2">{lang === "ar" ? d.shortAr : d.short}</p>
              </div>
            </Link>
          ))}
        </div>
      </main>
      <Footer lang={lang} />
    </div>
  );
}
