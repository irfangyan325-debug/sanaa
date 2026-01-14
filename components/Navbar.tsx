import Link from "next/link";
import { site } from "@/data/site";
import { Lang, t } from "@/data/translations";
import { LanguageToggle } from "./LanguageToggle";

export function Navbar({ lang }: { lang: Lang }) {
  const tr = t[lang];
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-bg/80 backdrop-blur">
      <div className="container flex h-16 items-center justify-between">
        <Link href={`/?lang=${lang}`} className="flex items-center gap-2">
          <div className="h-10 w-10 rounded-2xl bg-primary text-primaryFg grid place-items-center font-extrabold">
            S
          </div>
          <div className="leading-tight">
            <div className="font-extrabold tracking-tight">{site.name}</div>
            <div className="text-xs text-black/60">{site.tagline}</div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm font-semibold">
          <Link href={`/?lang=${lang}`} className="hover:opacity-70">{tr.nav.home}</Link>
          <Link href={`/dressess?lang=${lang}`} className="hover:opacity-70">{tr.nav.dresses}</Link>
          <Link href={`/services?lang=${lang}`} className="hover:opacity-70">{tr.nav.services}</Link>
          <Link href={`/about?lang=${lang}`} className="hover:opacity-70">{tr.nav.about}</Link>
          <Link href={`/contact?lang=${lang}`} className="hover:opacity-70">{tr.nav.contact}</Link>
        </nav>

        <div className="flex items-center gap-2">
          <LanguageToggle lang={lang} />
          <Link
            href={`/contact?lang=${lang}`}
            className="hidden sm:inline-flex rounded-2xl bg-primary px-4 py-2 text-sm font-semibold text-primaryFg hover:opacity-90"
          >
            {tr.common.getQuote}
          </Link>
        </div>
      </div>

      {/* mobile nav */}
      <div className="md:hidden border-t border-border">
        <div className="container py-2 flex items-center justify-between text-sm font-semibold">
          <Link href={`/dressess?lang=${lang}`} className="px-2 py-1 rounded-xl hover:bg-muted">{tr.nav.dresses}</Link>
          <Link href={`/services?lang=${lang}`} className="px-2 py-1 rounded-xl hover:bg-muted">{tr.nav.services}</Link>
          <Link href={`/contact?lang=${lang}`} className="px-2 py-1 rounded-xl hover:bg-muted">{tr.nav.contact}</Link>
        </div>
      </div>
    </header>
  );
}
