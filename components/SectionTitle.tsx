export function SectionTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-6">
      <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">{title}</h2>
      {subtitle ? <p className="mt-2 text-sm md:text-base text-black/60">{subtitle}</p> : null}
    </div>
  );
}
