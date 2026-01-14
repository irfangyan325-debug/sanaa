import Link from "next/link";
import { Card } from "@/components/Card";
import { t } from "@/data/translations";

export default function NotFound() {
  const tr = t.en;
  return (
    <div className="min-h-screen bg-elegant grid place-items-center p-6">
      <Card className="p-10 max-w-lg w-full text-center">
        <div className="text-3xl font-extrabold">{tr.notFound.title}</div>
        <p className="mt-3 text-sm text-black/70">{tr.notFound.desc}</p>
        <Link href="/" className="mt-6 inline-flex underline font-semibold">
          Go home
        </Link>
      </Card>
    </div>
  );
}
