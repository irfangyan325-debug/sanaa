import Link from "next/link";
import { site } from "@/data/site";
import { Lang, t } from "@/data/translations";

export function Footer({ lang }: { lang: Lang }) {
  const tr = t[lang];
  return (
    <footer className="border-t border-border mt-16">
      <div className="container py-10 grid gap-8 md:grid-cols-3">
        <div>
          <div className="text-lg font-extrabold">{site.name}</div>
          <p className="mt-2 text-sm text-black/60">{site.tagline}</p>
          <p className="mt-4 text-sm text-black/60">{site.address}</p>
        </div>

        <div className="grid gap-2 text-sm font-semibold">
          <Link href={`/?lang=${lang}`} className="hover:opacity-70">{tr.nav.home}</Link>
          <Link href={`/dresses?lang=${lang}`} className="hover:opacity-70">{tr.nav.dresses}</Link>
          <Link href={`/services?lang=${lang}`} className="hover:opacity-70">{tr.nav.services}</Link>
          <Link href={`/about?lang=${lang}`} className="hover:opacity-70">{tr.nav.about}</Link>
          <Link href={`/contact?lang=${lang}`} className="hover:opacity-70">{tr.nav.contact}</Link>
        </div>

        <div className="text-sm">
          <div className="font-extrabold">Contact</div>
          <div className="mt-2 text-black/70">Phone: {site.phone}</div>
          <div className="text-black/70">Email: {site.email}</div>
          <div className="mt-3">
            <a className="underline font-semibold" href={site.instagram} target="_blank" rel="noreferrer">
              Instagram
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="container py-4 text-xs text-black/60">
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
