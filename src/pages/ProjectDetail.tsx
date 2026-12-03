import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "@phosphor-icons/react";
import { useCmsContent } from "../lib/cms";
import { isSafeUrl } from "../lib/sanitize";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useMeta } from "../useMeta";

export default function ProjectDetail() {
  const { slug } = useParams();
  const { projects } = useCmsContent();
  const index = projects.findIndex((p) => p.slug === slug);
  const project = index >= 0 ? projects[index] : undefined;

  useMeta(
    project
      ? `${project.name} — Carles Marvin`
      : "Proyek tidak ditemukan — Carles Marvin"
  );

  if (!project) {
    return (
      <>
        <Navbar />
        <main id="main-content" className="min-h-[75svh] flex flex-col justify-center gutter max-w-6xl mx-auto pt-24">
          <p className="label-mono text-muted">404</p>
          <h1 className="font-display mt-3 text-balance" style={{ fontSize: "var(--text-h2)" }}>
            Project ini nggak ada
          </h1>
          <Link
            to="/#karya"
            viewTransition
            className="inline-flex items-center gap-2 label-mono text-accent mt-6 self-start hover:underline"
          >
            <ArrowLeft size={16} weight="regular" aria-hidden="true" />
            Lihat semua karya
          </Link>
        </main>
        <Footer />
      </>
    );
  }

  const liveUrl = isSafeUrl(project.live) ? project.live : undefined;
  const repoUrl = isSafeUrl(project.repo) ? project.repo : undefined;
  const prevProject = index > 0 ? projects[index - 1] : undefined;
  const nextProject = index < projects.length - 1 ? projects[index + 1] : undefined;

  return (
    <>
      <Navbar />
      <main id="main-content">
        <article className="pt-28 pb-16">
          <div className="gutter max-w-6xl mx-auto">
            <Link
              to="/#karya"
              viewTransition
              className="inline-flex items-center gap-2 label-mono text-muted hover:text-fg transition-colors duration-150"
            >
              <ArrowLeft size={16} weight="regular" aria-hidden="true" />
              Kembali ke karya
            </Link>

            <header className="mt-8 pb-8 border-b border-line">
              <p className="label-mono text-muted tabular-nums">
                {project.number} · {project.year} · {project.category}
              </p>
              <h1
                style={{
                  fontSize: "var(--text-h2)",
                  viewTransitionName: `project-title-${project.slug}`,
                }}
                className="font-display tracking-tight leading-[0.98] mt-3 text-balance"
              >
                {project.name}
              </h1>
              {project.summary && (
                <p className="text-muted text-lg max-w-[60ch] mt-4 text-pretty">
                  {project.summary}
                </p>
              )}

              {(liveUrl || repoUrl) && (
                <div className="flex flex-wrap gap-3 mt-6">
                  {liveUrl && (
                    <a
                      href={liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 h-11 px-5 rounded-lg bg-fg text-bg label-mono hover:bg-accent active:scale-[0.98] transition-[background-color,transform] duration-150"
                    >
                      Lihat live
                      <ArrowUpRight size={16} weight="regular" aria-hidden="true" />
                    </a>
                  )}
                  {repoUrl && (
                    <a
                      href={repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 h-11 px-5 rounded-lg border border-line text-fg label-mono hover:border-fg hover:bg-surface/60 active:scale-[0.98] transition-[border-color,background-color,transform] duration-150"
                    >
                      Lihat kode
                      <ArrowUpRight size={16} weight="regular" aria-hidden="true" />
                    </a>
                  )}
                </div>
              )}
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mt-10 items-start">
              <div className="lg:col-span-7">
                {project.image ? (
                  <div className="rounded-2xl border border-line bg-surface/40 p-2 overflow-hidden">
                    <img
                      src={project.image}
                      alt={`Tampilan ${project.name}`}
                      width={1200}
                      height={900}
                      fetchPriority="high"
                      style={{ viewTransitionName: `project-image-${project.slug}` }}
                      className="w-full aspect-[4/3] object-cover rounded-lg"
                    />
                  </div>
                ) : (
                  <div className="w-full aspect-[4/3] rounded-2xl border border-line bg-surface/40 flex items-center justify-center p-6">
                    <span className="label-mono text-muted text-center">
                      Screenshot menyusul
                    </span>
                  </div>
                )}
              </div>

              <div className="lg:col-span-5 space-y-6">
                {[
                  ["Masalah", project.problem],
                  ...(project.solution ? [["Solusi", project.solution]] : []),
                  ["Yang saya kerjakan", project.role],
                  ["Hasil", project.result],
                ].map(([label, text]) => (
                  <div key={label} className="rounded-2xl border border-line bg-surface/35 p-6 space-y-2">
                    <h2 className="label-mono text-accent">{label}</h2>
                    <p className="text-muted text-sm sm:text-base text-pretty">{text}</p>
                  </div>
                ))}

                <div className="rounded-2xl border border-line bg-surface/35 p-6 space-y-3">
                  <h2 className="label-mono text-accent">Teknologi</h2>
                  <ul className="flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <li
                        key={tech}
                        className="label-mono px-2.5 py-1 rounded-md border border-line text-fg bg-bg/70"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {project.gallery && project.gallery.length > 0 && (
              <div className="mt-14 pt-10 border-t border-line space-y-6">
                <h2 className="label-mono text-muted">Galeri tampilan</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {project.gallery.filter((u) => isSafeUrl(u)).map((imgUrl, idx) => (
                    <div key={imgUrl} className="rounded-2xl border border-line bg-surface/40 p-2 overflow-hidden">
                      <img
                        src={imgUrl}
                        alt={`Galeri ${project.name} ${idx + 1}`}
                        width={800}
                        height={600}
                        loading="lazy"
                        className="w-full aspect-[4/3] object-cover object-top rounded-lg"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </article>

        <nav
          aria-label="Navigasi antar proyek"
          className="gutter max-w-6xl mx-auto border-t border-line py-10 flex flex-wrap gap-4 justify-between items-center"
        >
          {prevProject ? (
            <Link
              to={`/karya/${prevProject.slug}`}
              viewTransition
              className="inline-flex items-center gap-2 label-mono text-muted hover:text-accent transition-colors duration-150 max-w-[45ch] truncate"
            >
              <ArrowLeft size={16} weight="regular" aria-hidden="true" />
              {prevProject.name}
            </Link>
          ) : (
            <span />
          )}
          {nextProject && (
            <Link
              to={`/karya/${nextProject.slug}`}
              viewTransition
              className="inline-flex items-center gap-2 label-mono text-muted hover:text-accent transition-colors duration-150 max-w-[45ch] truncate"
            >
              {nextProject.name}
              <ArrowRight size={16} weight="regular" aria-hidden="true" />
            </Link>
          )}
        </nav>
      </main>
      <Footer />
    </>
  );
}
