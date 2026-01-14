import Link from "next/link";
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

export default function ServicesPage({ searchParams }: { searchParams: Record<string, string | string[] | undefined> }) {
  const lang = getLang(searchParams);
  const tr = t[lang];
  const dir = lang === "ar" ? "rtl" : "ltr";

  return (
    <div dir={dir} className="min-h-screen bg-elegant">
      <Navbar lang={lang} />
      <main className="container pt-10">
        <SectionTitle
          title={tr.nav.services}
          subtitle={lang === "ar" ? "خياطة حسب الطلب + تعديلات مع تشطيب فاخر." : "Custom stitching + alterations with luxury finishing."}
        />

        <div className="grid gap-4 md:grid-cols-3">
          {tr.services.map((s) => (
            <Card key={s.title} className="p-7">
              <div className="text-lg font-extrabold">{s.title}</div>
              <p className="mt-2 text-sm text-black/70">{s.desc}</p>
              <div className="mt-5 text-sm text-black/60">
                {lang === "ar"
                  ? "أرسلي صور/فكرة التصميم والمقاسات وسنرد عليك بسرعة."
                  : "Send photos/idea + measurements and we’ll reply quickly."}
              </div>
              <Link href={`/contact?lang=${lang}`} className="mt-5 inline-flex underline font-semibold">
                {tr.common.getQuote}
              </Link>
            </Card>
          ))}
        </div>

        <Card className="p-7 mt-6">
          <div className="text-lg font-extrabold">{lang === "ar" ? "كيف تتم العملية؟" : "How it works"}</div>
          <ol className="mt-3 list-decimal ps-5 space-y-2 text-sm text-black/70">
            <li>{lang === "ar" ? "تواصلي معنا مع تفاصيلك." : "Message us with your request."}</li>
            <li>{lang === "ar" ? "نحدد القماش والتصميم والمقاسات." : "Confirm fabric, design, and measurements."}</li>
            <li>{lang === "ar" ? "بدء الخياطة والتحديثات حتى التسليم." : "Stitching starts + updates until delivery."}</li>
          </ol>
        </Card>
      </main>
      <Footer lang={lang} />
    </div>
  );
}
