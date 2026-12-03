import { ArrowUpRight } from "@phosphor-icons/react";
import { useCmsContent } from "../lib/cms";
import { isSafeUrl } from "../lib/sanitize";
import { SectionHeader } from "./SectionHeader";
import { Reveal } from "./Reveal";

export default function Certificates() {
  const { certificates } = useCmsContent();

  if (!certificates.length) return null;

  const gridCols =
    certificates.length === 2 || certificates.length === 4
      ? "grid-cols-1 md:grid-cols-2"
      : "grid-cols-1 md:grid-cols-3";

  return (
    <section id="sertifikat" className="section-space border-t border-line">
      <div className="gutter max-w-6xl mx-auto">
        <SectionHeader
          eyebrow="Sertifikat &amp; Lisensi"
          title="Pencapaian saya"
          description="Kelas industri dan sertifikasi teknis yang pernah saya selesaikan."
        />

        <div className={`grid ${gridCols} gap-6`}>
          {certificates.map((cert, idx) => {
            const safeUrl = isSafeUrl(cert.url) ? cert.url : undefined;
            const Wrapper = safeUrl ? "a" : "article";
            const wrapperProps = safeUrl
              ? {
                  href: safeUrl,
                  target: "_blank",
                  rel: "noopener noreferrer",
                }
              : {};

            return (
              <Reveal key={cert.slug} delay={Math.min(idx * 0.06, 0.24)}>
                <Wrapper
                  {...wrapperProps}
                  className="group h-full flex flex-col rounded-2xl border border-line bg-surface/40 p-2 hover:border-fg hover:bg-surface/70 transition-colors duration-150"
                >
                <div className="aspect-[4/3] overflow-hidden rounded-lg border border-line bg-bg">
                  {cert.image ? (
                    <img
                      src={cert.image}
                      alt={`Sertifikat ${cert.name}`}
                      width={600}
                      height={450}
                      loading="lazy"
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col justify-between p-6 bg-surface/60">
                      <span className="label-mono text-accent">Sertifikat</span>
                      <p className="font-display text-4xl tracking-tight text-fg/85">
                        {cert.issuer || "Sertifikat"}
                      </p>
                      <span className="label-mono text-muted tabular-nums">{cert.year}</span>
                    </div>
                  )}
                </div>

                <div className="p-4 pt-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="label-mono text-muted tabular-nums">
                        {(idx + 1).toString().padStart(2, "0")} · {cert.issuer || "Sertifikat"}
                      </span>
                      <span className="label-mono text-muted tabular-nums">
                        {cert.year}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl leading-tight text-balance group-hover:text-accent transition-colors duration-150">
                      {cert.name}
                    </h3>
                  </div>

                  {safeUrl && (
                    <span className="label-mono text-accent inline-flex items-center gap-1 pt-3 border-t border-line/70">
                      Lihat kredensial
                      <ArrowUpRight size={16} weight="regular" aria-hidden="true" />
                    </span>
                  )}
                </div>
                </Wrapper>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
