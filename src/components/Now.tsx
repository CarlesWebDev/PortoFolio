import { useCmsContent } from "../lib/cms";
import { Reveal } from "./Reveal";

const fallbackItems = [
  {
    label: "Lagi Ngoding",
    text: "Merombak tampilan portofolio dan nyiapin struktur CMS-nya.",
  },
  {
    label: "Lagi Belajar",
    text: "View Transitions API, aksesibilitas web, dan optimasi performa.",
  },
  {
    label: "Lagi Dengerin",
    text: "Lo-fi instrumental dan soundtrack game sambil ngulik kode.",
  },
];

const fallbackUpdated = "November 2026";

export default function Now() {
  const { now } = useCmsContent();
  const items = now?.items ?? fallbackItems;
  const updated = now?.updated ?? fallbackUpdated;

  return (
    <section className="border-t border-line bg-surface/35">
      <div className="gutter max-w-6xl mx-auto py-14 md:py-16">
        <div className="flex flex-wrap items-baseline justify-between gap-4 mb-8">
          <p className="label-mono text-muted">Sekarang (Now)</p>
          <p className="label-mono text-muted">Terakhir diupdate: {updated}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((item, idx) => (
            <Reveal key={item.label} delay={idx * 0.06}>
              <div className="h-full rounded-2xl border border-line bg-bg/70 p-6 space-y-2">
                <p className="label-mono text-accent">{item.label}</p>
                <p className="text-fg/90 text-sm sm:text-base text-pretty">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
