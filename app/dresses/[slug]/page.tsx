import Image from "next/image";
import Link from "next/link";
import { dresses } from "@/data/dresses";
import { Lang, t } from "@/data/translations";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/Card";
import { Button } from "@/components/Button";
import { site } from "@/data/site";

function getLang(searchParams: Record<string, string | string[] | undefined>): Lang {
  const raw = searchParams.lang;
  const v = Array.isArray(raw) ? raw[0] : raw;
  return v === "ar" ? "ar" : "en";
}

export default function DressDetail({
  params,
  searchParams,
}: {
  params: { slug: string };
  searchParams: Record<string, string | string[] | undefined>;
}) {
  const lang = getLang(searchParams);
  const tr = t[lang];
  const dir = lang === "ar" ? "rtl" : "ltr";

  const dress = dresses.find((d) => d.slug === params.slug);
  if (!dress) {
    return (
      <div dir={dir} className="min-h-screen bg-elegant">
        <Navbar lang={lang} />
        <main className="container pt-10">
          <Card className="p-8">
            <div className="text-2xl font-extrabold">Not found</div>
            <Link href={`/dresses?lang=${lang}`} className="underline font-semibold mt-3 inline-flex">
              {tr.common.back}
            </Link>
          </Card>
        </main>
        <Footer lang={lang} />
      </div>
    );
  }

  const wa = site.whatsapp.replace("+", "");
  const waText =
    lang === "ar"
      ? `مرحباً سناء! أريد الاستفسار عن: ${dress.nameAr}`
      : `Hello SANAA! I want to inquire about: ${dress.name}`;
  const waUrl = `https://wa.me/${wa}?text=${encodeURIComponent(waText)}`;

  return (
    <div dir={dir} className="min-h-screen bg-elegant">
      <Navbar lang={lang} />

      <main className="container pt-10">
        <Link href={`/dresses?lang=${lang}`} className="text-sm font-semibold underline">
          ← {tr.common.back}
        </Link>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <Card className="p-4">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
              <Image src={dress.image} alt={dress.name} fill className="object-cover" priority />
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3">
              {dress.gallery.slice(0, 3).map((img) => (
                <div key={img} className="relative aspect-square overflow-hidden rounded-2xl border border-border bg-card">
                  <Image src={img} alt={dress.name} fill className="object-cover" />
                </div>
              ))}
            </div>
          </Card>

          <div className="space-y-4">
            <Card className="p-7">
              <div className="text-xs uppercase tracking-wide text-black/60">{dress.category}</div>
              <h1 className="mt-2 text-3xl md:text-4xl font-extrabold">
                {lang === "ar" ? dress.nameAr : dress.name}
              </h1>
              <p className="mt-3 text-black/70">{lang === "ar" ? dress.shortAr : dress.short}</p>

              <div className="mt-5 flex flex-wrap items-center gap-2">
                {dress.colors.map((c) => (
                  <span key={c} className="rounded-full border border-border bg-muted px-3 py-1 text-xs font-semibold">
                    {c}
                  </span>
                ))}
              </div>

              <div className="mt-6 text-lg font-extrabold">
                {tr.common.from} <span className="text-primary">AED {dress.priceFromAED}</span>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a href={waUrl} target="_blank" rel="noreferrer">
                  <Button>{tr.contact.whatsapp}</Button>
                </a>
                <Link href={`/contact?lang=${lang}`}>
                  <Button variant="ghost">{tr.common.getQuote}</Button>
                </Link>
              </div>
            </Card>

            <Card className="p-7">
              <div className="text-lg font-extrabold">{lang === "ar" ? "التفاصيل" : "Details"}</div>
              <ul className="mt-3 list-disc ps-5 space-y-1 text-sm text-black/70">
                {(lang === "ar" ? dress.details.ar : dress.details.en).map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      </main>

      <Footer lang={lang} />
    </div>
  );
}
