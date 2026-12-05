import { Link, useSearchParams } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowUpRight } from "@phosphor-icons/react";
import { useCmsContent } from "../lib/cms";
import type { Project } from "../data/projects";
import { SectionHeader } from "./SectionHeader";
import { Reveal } from "./Reveal";

type FilterKey = "semua" | "web" | "mobile" | "bisnis";

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "semua", label: "Semua" },
  { key: "web", label: "Web & Produk" },
  { key: "bisnis", label: "Agensi & Bisnis" },
  { key: "mobile", label: "Mobile & Tools" },
];

function matchesFilter(project: Project, filter: FilterKey): boolean {
  if (filter === "semua") return true;
  const cat = project.category.toLowerCase();
  if (filter === "mobile") {
    return cat.includes("mobile") || cat.includes("tools");
  }
  if (filter === "bisnis") {
    return (
      cat.includes("agensi") ||
      cat.includes("corporate") ||
      cat.includes("business") ||
      cat.includes("fintech")
    );
  }
  return (
    cat.includes("web") ||
    cat.includes("template") ||
    cat.includes("management")
  );
}

function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  return (
    <Link
      to={`/karya/${project.slug}`}
      viewTransition
      className={`group h-full flex flex-col rounded-2xl border border-line bg-surface/40 p-2 hover:border-fg hover:bg-surface/70 transition-colors duration-150 ${
        featured ? "md:grid md:grid-cols-12 md:gap-4" : ""
      }`}
    >
      <div
        className={`aspect-[16/10] overflow-hidden rounded-lg border border-line bg-bg ${
          featured ? "md:col-span-7 md:aspect-[16/10]" : ""
        }`}
      >
        {project.image ? (
          <img
            src={project.image}
            alt={`Tampilan ${project.name}`}
            width={800}
            height={500}
            loading="lazy"
            style={{ viewTransitionName: `project-image-${project.slug}` }}
            className="w-full h-full object-cover object-top"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-surface">
            <span className="label-mono text-muted">{project.category}</span>
          </div>
        )}
      </div>

      <div
        className={`p-4 pt-5 flex-1 flex flex-col justify-between gap-5 ${
          featured ? "md:col-span-5 md:p-5" : ""
        }`}
      >
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="label-mono text-muted tabular-nums">
              {project.number} · {project.category}
            </span>
            <span className="label-mono text-muted tabular-nums">{project.year}</span>
          </div>

          <h3
            style={{ viewTransitionName: `project-title-${project.slug}` }}
            className={`font-display tracking-tight leading-none group-hover:text-accent transition-colors duration-150 flex items-center justify-between gap-2 ${
              featured ? "text-3xl sm:text-4xl lg:text-5xl" : "text-3xl sm:text-4xl"
            }`}
          >
            <span className="truncate">{project.name}</span>
            <ArrowUpRight
              size={16}
              weight="regular"
              aria-hidden="true"
              className="shrink-0 text-muted group-hover:text-accent transition-colors duration-150"
            />
          </h3>

          <p
            className={`text-muted text-sm sm:text-base text-pretty ${
              featured ? "line-clamp-4" : "line-clamp-3"
            }`}
          >
            {project.summary || project.result || project.problem}
          </p>

          {project.role && (
            <p className="text-xs text-muted/85 line-clamp-2 pt-1 text-pretty">
              <span className="text-fg/80">Peran:</span> {project.role}
            </p>
          )}
        </div>

        <ul className="flex flex-wrap gap-2 pt-3 border-t border-line/70">
          {project.stack.slice(0, 4).map((tech) => (
            <li
              key={tech}
              className="label-mono px-2.5 py-1 rounded-md border border-line text-muted bg-bg/60"
            >
              {tech}
            </li>
          ))}
        </ul>
      </div>
    </Link>
  );
}

function ProjectRow({ project }: { project: Project }) {
  return (
    <li className="border-b border-line">
      <Link
        to={`/karya/${project.slug}`}
        viewTransition
        className="group grid grid-cols-[auto_1fr_auto] md:grid-cols-12 items-center gap-4 py-4 md:py-5 rounded-lg hover:bg-surface/40 px-2 -mx-2 transition-colors duration-150"
      >
        <span className="label-mono text-muted tabular-nums md:col-span-1">
          {project.number}
        </span>

        <div className="md:col-span-4 min-w-0">
          <h3
            style={{ viewTransitionName: `project-title-${project.slug}` }}
            className="font-display text-2xl sm:text-3xl leading-none truncate group-hover:text-accent transition-colors duration-150"
          >
            {project.name}
          </h3>
          <p className="label-mono text-muted mt-1 md:hidden">
            {project.category} · {project.year}
          </p>
        </div>

        <p className="hidden md:block md:col-span-2 label-mono text-muted truncate">
          {project.category}
        </p>

        <p className="hidden md:block md:col-span-2 label-mono text-muted/80 truncate">
          {project.stack.slice(0, 2).join(" · ")}
        </p>

        <div className="hidden md:flex md:col-span-2 items-center justify-end gap-3">
          {project.image && (
            <img
              src={project.image}
              alt=""
              width={80}
              height={50}
              loading="lazy"
              style={{ viewTransitionName: `project-image-${project.slug}` }}
              className="w-16 h-10 object-cover rounded-md border border-line shrink-0"
            />
          )}
          <span className="label-mono text-muted tabular-nums">{project.year}</span>
        </div>

        <span className="md:col-span-1 flex justify-end text-muted group-hover:text-accent transition-colors duration-150">
          <ArrowUpRight size={16} weight="regular" aria-hidden="true" />
        </span>
      </Link>
    </li>
  );
}

export default function SelectedWork() {
  const { projects } = useCmsContent();
  const [searchParams, setSearchParams] = useSearchParams();

  const rawFilter = searchParams.get("kategori") as FilterKey | null;
  const activeFilter: FilterKey =
    rawFilter && FILTERS.some((f) => f.key === rawFilter) ? rawFilter : "semua";

  const filtered = projects.filter((p) => matchesFilter(p, activeFilter));

  const handleFilter = (key: FilterKey) => {
    if (key === "semua") {
      searchParams.delete("kategori");
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ kategori: key }, { replace: true });
    }
  };

  // In "semua" view, highlight top 4 projects with images as showcase cards, rest as scannable index
  const showcaseProjects =
    activeFilter === "semua" ? filtered.filter((p) => p.image).slice(0, 4) : filtered;
  const showcaseSlugs = new Set(showcaseProjects.map((p) => p.slug));
  const archiveProjects =
    activeFilter === "semua" ? filtered.filter((p) => !showcaseSlugs.has(p.slug)) : [];

  return (
    <section id="karya" className="section-space border-t border-line">
      <div className="gutter max-w-6xl mx-auto">
        <SectionHeader
          eyebrow="Karya terpilih"
          title="Yang pernah saya bikin"
          description="Beberapa proyek web, aplikasi mobile, dan sistem internal yang sudah selesai dikerjakan."
          action={
            <div role="tablist" aria-label="Filter kategori karya" className="flex flex-wrap gap-2">
              {FILTERS.map((f) => {
                const selected = activeFilter === f.key;
                return (
                  <button
                    key={f.key}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => handleFilter(f.key)}
                    className={`relative label-mono h-9 px-4 rounded-lg border transition-colors duration-150 ${
                      selected
                        ? "text-bg border-fg"
                        : "border-line text-muted hover:text-fg hover:border-fg"
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="work-filter-pill"
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute inset-0 rounded-[7px] bg-fg -z-10"
                      />
                    )}
                    {f.label}
                  </button>
                );
              })}
            </div>
          }
        />

        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-line p-10 text-center">
            <p className="text-muted">Belum ada karya untuk kategori ini.</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {showcaseProjects.map((project, idx) => {
                const isLead = idx === 0 && showcaseProjects.length > 1;
                return (
                  <Reveal
                    key={project.slug}
                    delay={Math.min(idx * 0.06, 0.24)}
                    className={isLead ? "md:col-span-2" : ""}
                  >
                    <ProjectCard project={project} featured={isLead} />
                  </Reveal>
                );
              })}
            </div>

            {archiveProjects.length > 0 && (
              <Reveal className="mt-16">
                <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-line">
                  <p className="label-mono text-muted">Arsip proyek lainnya</p>
                  <span className="label-mono text-muted tabular-nums">
                    {archiveProjects.length} proyek
                  </span>
                </div>
                <ul>
                  {archiveProjects.map((project) => (
                    <ProjectRow key={project.slug} project={project} />
                  ))}
                </ul>
              </Reveal>
            )}
          </>
        )}
      </div>
    </section>
  );
}
