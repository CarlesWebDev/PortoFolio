import { ArrowUpRight } from "@phosphor-icons/react";
import { useCmsContent } from "../lib/cms";
import { isSafeUrl } from "../lib/sanitize";
import { SectionHeader } from "./SectionHeader";
import { Reveal } from "./Reveal";

export default function Certificates() {
  const { certificates } = useCmsContent();

  if (!certificates.length) return null;

  return (
    <section id="sertifikat" className="section-space border-t border-line">
      <div className="gutter max-w-6xl mx-auto">
        <SectionHeader
          eyebrow="Sertifikat &amp; Lisensi"
          title="Pencapaian saya"
          description="Kelas industri dan sertifikasi teknis yang pernah saya selesaikan."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                  className="group h-full flex items-center gap-4 rounded-2xl border border-line bg-surface/40 p-3 hover:border-fg hover:bg-surface/70 transition-colors duration-150"
                >
                  <div className="w-24 sm:w-28 aspect-[4/3] shrink-0 overflow-hidden rounded-lg border border-line bg-bg">
                    {cert.image ? (
                      <img
                        src={cert.image}
                        alt={`Sertifikat ${cert.name}`}
                        width={240}
                        height={180}
                        loading="lazy"
                        className="w-full h-full object-cover object-top"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center p-2 bg-surface/60">
                        <span className="label-mono text-muted text-center truncate">
                          {cert.issuer || "Sertifikat"}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="min-w-0 flex-1 flex flex-col justify-between gap-2 py-0.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="label-mono text-muted tabular-nums truncate">
                        {(idx + 1).toString().padStart(2, "0")} · {cert.issuer || "Sertifikat"}
                      </span>
                      <span className="label-mono text-muted tabular-nums shrink-0">
                        {cert.year}
                      </span>
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl leading-tight text-balance group-hover:text-accent transition-colors duration-150">
                      {cert.name}
                    </h3>
                    {safeUrl && (
                      <span className="label-mono text-accent inline-flex items-center gap-1">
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
