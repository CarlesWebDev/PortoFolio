import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowDownRight, ArrowUpRight } from "@phosphor-icons/react";
import { useCmsContent } from "../lib/cms";
import { isSafeUrl } from "../lib/sanitize";

function getWibTime() {
  return new Intl.DateTimeFormat("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
    timeZone: "Asia/Jakarta",
  }).format(new Date());
}

export default function Hero() {
  const { settings, projects } = useCmsContent();
  const [time, setTime] = useState(getWibTime);

  useEffect(() => {
    const id = setInterval(() => setTime(getWibTime()), 1000);
    return () => clearInterval(id);
  }, []);

  const featured = projects.find((p) => p.image) ?? projects[0];
  const ctaHref = isSafeUrl(settings?.hero_cta_link) ? settings!.hero_cta_link! : "#kontak";

  return (
    <section className="min-h-[100svh] flex flex-col justify-between pt-24 pb-10 md:pb-12">
      <div className="gutter max-w-6xl mx-auto w-full flex-1 flex flex-col justify-between gap-10">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-4 rise">
          <p className="label-mono text-muted">
            {settings?.hero_label || "Carles Marvin · Fullstack Web & Mobile Developer"}
          </p>
          <div className="flex items-center gap-5">
            <span className="label-mono text-muted tabular-nums" aria-label={`Waktu Jakarta ${time} WIB`}>
              {time} WIB
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-end my-auto py-4">
          <div className="lg:col-span-8 space-y-6">
            <h1
              className="font-display leading-[0.96] tracking-tight text-balance rise"
              style={{ fontSize: "var(--text-hero)", animationDelay: "60ms" }}
            >
              {settings?.hero_greeting ||
                "Bikin web dan aplikasi yang rapi, cepat, dan enak dipakai."}
            </h1>

            <p
              className="text-muted text-lg md:text-xl max-w-[54ch] text-pretty rise"
              style={{ animationDelay: "140ms" }}
            >
              Mulai dari landing page agensi, tools internal pakai OCR, sampai platform fintech dan aplikasi mobile. Semua dikerjakan langsung dari tampilan sampai backend.
            </p>

            <div
              className="pt-2 flex flex-wrap items-center gap-4 rise"
              style={{ animationDelay: "220ms" }}
            >
              <a
                href="#karya"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-fg text-bg label-mono hover:bg-accent transition-colors"
              >
                Lihat karya terpilih
                <ArrowDownRight size={16} weight="bold" aria-hidden="true" />
              </a>
              <a
                href={ctaHref}
                className="inline-flex items-center gap-2 px-6 py-3.5 border border-line text-fg label-mono hover:border-fg transition-colors"
              >
                {settings?.hero_cta_text || "Ngobrol yuk"}
                <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
              </a>
            </div>
          </div>

          {featured && (
            <div className="lg:col-span-4 rise" style={{ animationDelay: "260ms" }}>
              <Link
                to={`/karya/${featured.slug}`}
                viewTransition
                className="group block border border-line bg-surface/60 p-3 hover:border-fg transition-colors"
              >
                <div className="flex items-center justify-between gap-2 pb-2.5">
                  <span className="label-mono text-muted">Karya terbaru</span>
                  <span className="label-mono text-accent inline-flex items-center gap-1">
                    {featured.year}
                    <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
                  </span>
                </div>
                {featured.image && (
                  <div className="aspect-[16/10] overflow-hidden border border-line bg-bg">
                    <img
                      src={featured.image}
                      alt={`Pratinjau ${featured.name}`}
                      width={640}
                      height={400}
                      fetchPriority="high"
                      className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                )}
                <div className="pt-3 flex items-baseline justify-between gap-3">
                  <span className="font-display text-2xl leading-none truncate">
                    {featured.name}
                  </span>
                  <span className="label-mono text-muted shrink-0">
                    {featured.category}
                  </span>
                </div>
              </Link>
            </div>
          )}
        </div>

        {/* Bottom facts strip */}
        <dl className="grid grid-cols-2 sm:grid-cols-3 gap-6 border-t border-line pt-6 rise" style={{ animationDelay: "300ms" }}>
          <div>
            <dt className="label-mono text-muted">Proyek Rilis</dt>
            <dd className="font-display text-2xl md:text-3xl mt-1 tabular-nums">
              {projects.length} Karya
            </dd>
          </div>
          <div>
            <dt className="label-mono text-muted">Fokus Utama</dt>
            <dd className="font-display text-2xl md:text-3xl mt-1">
              Web, Mobile &amp; Sistem
            </dd>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <dt className="label-mono text-muted">Domisili</dt>
            <dd className="font-display text-2xl md:text-3xl mt-1">
              Tangerang Selatan, ID
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
