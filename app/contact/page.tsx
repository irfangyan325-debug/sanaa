"use client";

import { useMemo, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/Card";
import { Button } from "@/components/Button";
import { SectionTitle } from "@/components/SectionTitle";
import { Lang, t } from "@/data/translations";
import { site } from "@/data/site";

function getLangFromUrl(): Lang {
  if (typeof window === "undefined") return "en";
  const url = new URL(window.location.href);
  return url.searchParams.get("lang") === "ar" ? "ar" : "en";
}

export default function ContactPage() {
  const lang = useMemo(() => getLangFromUrl(), []);
  const tr = t[lang];
  const dir = lang === "ar" ? "rtl" : "ltr";

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const wa = site.whatsapp.replace("+", "");
  const waText =
    lang === "ar"
      ? `مرحباً سناء! اسمي ${name || "..."}. رقم هاتفي: ${phone || "..."}. الرسالة: ${message || "..."}`
      : `Hello SANAA! My name is ${name || "..."}. Phone: ${phone || "..."}. Message: ${message || "..."}`;
  const waUrl = `https://wa.me/${wa}?text=${encodeURIComponent(waText)}`;

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, message }),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("sent");
      setName("");
      setPhone("");
      setMessage("");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div dir={dir} className="min-h-screen bg-elegant">
      <Navbar lang={lang} />
      <main className="container pt-10">
        <SectionTitle title={tr.contact.title} subtitle={tr.contact.subtitle} />

        <div className="grid gap-4 lg:grid-cols-2">
          <Card className="p-7">
            <form onSubmit={onSubmit} className="space-y-4">
              <div>
                <label className="text-sm font-semibold">{tr.contact.name}</label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-2 w-full rounded-2xl border border-border bg-card px-4 py-3 outline-none"
                  placeholder={lang === "ar" ? "مثال: أمينة" : "e.g., Amina"}
                />
              </div>

              <div>
                <label className="text-sm font-semibold">{tr.contact.phone}</label>
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="mt-2 w-full rounded-2xl border border-border bg-card px-4 py-3 outline-none"
                  placeholder="+971..."
                />
              </div>

              <div>
                <label className="text-sm font-semibold">{tr.contact.message}</label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="mt-2 w-full rounded-2xl border border-border bg-card px-4 py-3 outline-none min-h-[140px]"
                  placeholder={lang === "ar" ? "اكتبي تفاصيل الطلب..." : "Write your request details..."}
                />
              </div>

              <div className="flex flex-wrap gap-3">
                <Button type="submit" disabled={status === "sending"}>
                  {status === "sending" ? "..." : tr.contact.send}
                </Button>
                <a href={waUrl} target="_blank" rel="noreferrer">
                  <Button type="button" variant="ghost">{tr.contact.whatsapp}</Button>
                </a>
              </div>

              {status === "sent" ? (
                <p className="text-sm font-semibold text-green-700">
                  {lang === "ar" ? "تم الإرسال بنجاح!" : "Message sent successfully!"}
                </p>
              ) : null}
              {status === "error" ? (
                <p className="text-sm font-semibold text-red-700">
                  {lang === "ar" ? "حدث خطأ. جربي واتساب." : "Something went wrong. Please try WhatsApp."}
                </p>
              ) : null}
            </form>
          </Card>

          <Card className="p-7">
            <div className="text-lg font-extrabold">{lang === "ar" ? "معلومات المتجر" : "Shop info"}</div>
            <div className="mt-4 text-sm text-black/70 space-y-2">
              <div><span className="font-semibold">Address:</span> {site.address}</div>
              <div><span className="font-semibold">Phone:</span> {site.phone}</div>
              <div><span className="font-semibold">Email:</span> {site.email}</div>
            </div>

            <div className="mt-6 rounded-3xl border border-border bg-muted p-5">
              <div className="font-extrabold">{lang === "ar" ? "مواعيد العمل" : "Working hours"}</div>
              <div className="mt-2 text-sm text-black/70">
                {lang === "ar" ? "يومياً 10 صباحاً - 10 مساءً (قابل للتعديل)" : "Daily 10am – 10pm (edit as needed)"}
              </div>
            </div>

            <div className="mt-6 text-sm text-black/60">
              {lang === "ar"
                ? "يمكنك إضافة خريطة Google لاحقاً بسهولة."
                : "You can add a Google Map embed here anytime."}
            </div>
          </Card>
        </div>
      </main>
      <Footer lang={lang} />
    </div>
  );
}
