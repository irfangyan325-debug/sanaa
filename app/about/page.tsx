import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/Card";
import { SectionTitle } from "@/components/SectionTitle";
import { Lang, t } from "@/data/translations";

function getLang(searchParams: Record<string, string | string[] | undefined>): Lang {
  const raw = searchParams.lang;
  const v = Array.isArray(raw) ? raw[0] : raw;
  return v === "ar" ? "ar" : "en";
}

export default function AboutPage({ searchParams }: { searchParams: Record<string, string | string[] | undefined> }) {
  const lang = getLang(searchParams);
  const tr = t[lang];
  const dir = lang === "ar" ? "rtl" : "ltr";

  return (
    <div dir={dir} className="min-h-screen bg-elegant">
      <Navbar lang={lang} />
      <main className="container pt-10">
        <SectionTitle title={tr.about.title} />
        <div className="grid gap-4 md:grid-cols-2">
          <Card className="p-8">
            <p className="text-black/75 leading-7">{tr.about.p1}</p>
            <p className="mt-4 text-black/75 leading-7">{tr.about.p2}</p>
          </Card>
          <Card className="p-8">
            <div className="text-lg font-extrabold">{lang === "ar" ? "قيمنا" : "Our values"}</div>
            <ul className="mt-3 list-disc ps-5 space-y-2 text-sm text-black/70">
              <li>{lang === "ar" ? "أناقة مع راحة" : "Elegance with comfort"}</li>
              <li>{lang === "ar" ? "تشطيب فاخر" : "Luxury finishing"}</li>
              <li>{lang === "ar" ? "مقاس مثالي" : "Perfect fit"}</li>
              <li>{lang === "ar" ? "تواصل سريع" : "Fast communication"}</li>
            </ul>
          </Card>
        </div>
      </main>
      <Footer lang={lang} />
    </div>
  );
}
