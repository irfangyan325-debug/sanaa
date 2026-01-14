import Image from "next/image";
import Link from "next/link";
import { dresses } from "@/data/dresses";
import { Lang, t } from "@/data/translations";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/Button";
import { Badge } from "@/components/Badge";
import { Card } from "@/components/Card";
import { SectionTitle } from "@/components/SectionTitle";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

function getLang(searchParams: Record<string, string | string[] | undefined>): Lang {
  const raw = searchParams.lang;
  const v = Array.isArray(raw) ? raw[0] : raw;
  return v === "ar" ? "ar" : "en";
}

export default function Home({ searchParams }: { searchParams: Record<string, string | string[] | undefined> }) {
  const lang = getLang(searchParams);
  const tr = t[lang];
  const dir = lang === "ar" ? "rtl" : "ltr";

  const featured = dresses.slice(0, 4);

  return (
    <div dir={dir} className="min-h-screen bg-elegant">
      <Navbar lang={lang} />

      {/* HERO */}
      <section className="container pt-10 md:pt-16">
        <div className="grid gap-10 md:grid-cols-2 items-center">
          <div>
            <div className="flex flex-wrap gap-2">
              {tr.hero.chips.map((c) => (
                <Badge key={c}>{c}</Badge>
              ))}
            </div>

            <h1 className="mt-6 text-4xl md:text-6xl font-extrabold tracking-tight">
              {tr.hero.title}
              <span className="block text-black/70 text-xl md:text-2xl font-semibold mt-3">
                {tr.hero.subtitle}
              </span>
            </h1>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={`/dresses?lang=${lang}`}>
                <Button>{tr.hero.ctaPrimary}</Button>
              </Link>
              <Link href={`/services?lang=${lang}`}>
                <Button variant="ghost">{tr.hero.ctaSecondary}</Button>
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3 text-sm">
              <Card className="p-4">
                <div className="font-extrabold">Dubai</div>
                <div className="text-black/60 mt-1">Local boutique & fittings</div>
              </Card>
              <Card className="p-4">
                <div className="font-extrabold">Custom</div>
                <div className="text-black/60 mt-1">Stitching & alterations</div>
              </Card>
            </div>
          </div>

          <div className="relative">
            <Card className="p-3">
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
                <Image
                  src={featured[0]?.image || "/dresses/abaya-1.jpg"}
                  alt="SANAA Dress"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </Card>

            <div className="mt-4 grid grid-cols-3 gap-3">
              {featured.slice(1, 4).map((d) => (
                <div key={d.slug} className="relative aspect-square overflow-hidden rounded-3xl border border-border bg-card">
                  <Image src={d.image} alt={d.name} fill className="object-cover" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED */}
      <section className="container mt-14">
        <div className="flex items-end justify-between gap-6">
          <SectionTitle title={tr.sections.featured} />
          <Link href={`/dresses?lang=${lang}`} className="text-sm font-semibold underline">
            {tr.common.viewAll}
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((d) => (
            <Link
              key={d.slug}
              href={`/dresses/${d.slug}?lang=${lang}`}
              className="group rounded-3xl border border-border bg-card shadow-soft overflow-hidden"
            >
              <div className="relative aspect-[4/5]">
                <Image src={d.image} alt={d.name} fill className="object-cover group-hover:scale-[1.03] transition" />
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="font-extrabold">{lang === "ar" ? d.nameAr : d.name}</div>
                  <span className="text-xs rounded-full border border-border px-2 py-1 bg-muted">
                    {d.category}
                  </span>
                </div>
                <p className="mt-2 text-sm text-black/60 line-clamp-2">
                  {lang === "ar" ? d.shortAr : d.short}
                </p>
                <div className="mt-3 text-sm font-semibold">
                  {tr.common.from} <span className="text-primary">AED {d.priceFromAED}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* WHY */}
      <section className="container mt-16">
        <SectionTitle title={tr.sections.why} />
        <div className="grid gap-4 md:grid-cols-3">
          {tr.why.map((w) => (
            <Card key={w.title} className="p-6">
              <div className="text-lg font-extrabold">{w.title}</div>
              <p className="mt-2 text-sm text-black/70">{w.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section className="container mt-16">
        <div className="flex items-end justify-between gap-6">
          <SectionTitle title={tr.sections.services} subtitle={lang === "ar" ? "تفاصيل خياطة فاخرة حسب ذوقك." : "Premium stitching tailored to your style."} />
          <Link href={`/services?lang=${lang}`} className="text-sm font-semibold underline">
            {tr.common.bookNow}
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {tr.services.map((s) => (
            <Card key={s.title} className="p-6">
              <div className="text-lg font-extrabold">{s.title}</div>
              <p className="mt-2 text-sm text-black/70">{s.desc}</p>
              <Link href={`/contact?lang=${lang}`} className="mt-4 inline-flex text-sm font-semibold underline">
                {tr.common.getQuote}
              </Link>
            </Card>
          ))}
        </div>
      </section>

      <Footer lang={lang} />
      <WhatsAppFloat />
    </div>
  );
}
