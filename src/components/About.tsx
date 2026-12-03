import { useMemo } from "react";
import { useCmsContent } from "../lib/cms";
import { sanitizeHtml } from "../lib/sanitize";
import { SectionHeader } from "./SectionHeader";
import { Reveal } from "./Reveal";

const CAPABILITIES = [
  {
    group: "Frontend & UI",
    items: ["React & Next.js", "Vue.js", "TypeScript", "Tailwind CSS"],
  },
  {
    group: "Backend & Data",
    items: ["Go (Gin)", "Laravel", "Spring Boot", "PostgreSQL & Supabase"],
  },
  {
    group: "Mobile & Tooling",
    items: ["React Native & Expo", "Flutter", "Docker & Git", "WebRTC & PWA"],
  },
];

const EXPERIENCES = [
  {
    period: "Juni 2025 – Desember 2025",
    role: "Internship Developer",
    company: "PT. Teknologi Inovasi Mandiri (TIM)",
    summary:
      "Mengembangkan aplikasi mobile Sales, mengelola CMS web, serta merombak dan membuat 3 website perusahaan (TIM, STI, AAP).",
  },
];

export default function About() {
  const { about } = useCmsContent();
  const safeBody = useMemo(
    () => (about?.body ? sanitizeHtml(about.body) : null),
    [about?.body]
  );

  return (
    <section id="tentang" className="section-space border-t border-line">
      <div className="gutter max-w-6xl mx-auto">
        <SectionHeader
          eyebrow="Tentang"
          title={
            about?.headline ||
            "Saya Carles, developer yang seleranya ngulik di hasil kerjanya"
          }
        />

        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-4 space-y-5">
            {about?.photoUrl ? (
              <img
                src={about.photoUrl}
                alt="Foto Carles Marvin"
                width={480}
                height={600}
                loading="lazy"
                className="w-full aspect-[4/5] object-cover rounded-2xl border border-line"
              />
            ) : (
              <div className="rounded-2xl border border-line bg-surface/50 p-6 space-y-6">
                <div className="flex items-center justify-between">
                  <span className="label-mono text-muted">Profil</span>
                  <span className="label-mono text-accent">ID · WIB</span>
                </div>
                <p className="font-display text-4xl leading-none tracking-tight">
                  Carles Marvin
                </p>
                <dl className="space-y-3 pt-4 border-t border-line text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="label-mono text-muted">Basis</dt>
                    <dd className="text-right">Tangerang Selatan</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="label-mono text-muted">Peran</dt>
                    <dd className="text-right">Fullstack &amp; Mobile</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="label-mono text-muted">Bahasa</dt>
                    <dd className="text-right">Indonesia · English</dd>
                  </div>
                </dl>
              </div>
            )}
          </div>

          <div className="md:col-span-8 space-y-8">
            {safeBody ? (
              <div
                className="text-muted space-y-4 max-w-[62ch] [&_p]:mb-3 [&_a]:text-fg [&_a]:link-underline [&_strong]:text-fg"
                dangerouslySetInnerHTML={{ __html: safeBody }}
              />
            ) : (
              <div className="space-y-4 text-muted max-w-[62ch]">
                <p>
                  Saya suka bagian dari web yang paling jarang dibahas: detail kecil yang bikin sesuatu terasa niat. Spacing yang konsisten, hover yang responsif, dan halaman yang kebuka cepat bahkan di sinyal jelek. Buat saya itu bukan polesan terakhir, tapi kerjaan utamanya.
                </p>
                <p>
                  Cara kerja saya sederhana: mulai dari masalah yang nyata, bangun yang paling kecil yang bisa langsung dipakai, terus rapikan sampai enak dilihat. Saya lebih pilih satu hal yang selesai daripada lima hal yang setengah jalan.
                </p>
                <p>
                  Sekarang saya lagi fokus ngasah craft frontend dan arsitektur aplikasi lintas platform. Kalau kamu punya project yang butuh orang yang peduli sama detail kayak gini,{" "}
                  <a href="#kontak" className="link-underline text-fg">
                    ngobrol yuk
                  </a>
                  .
                </p>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-line">
              {CAPABILITIES.map((cap) => (
                <div key={cap.group} className="space-y-3">
                  <h3 className="label-mono text-accent">{cap.group}</h3>
                  <ul className="space-y-1.5 text-sm text-muted">
                    {cap.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="pt-6 border-t border-line space-y-4">
              <h3 className="label-mono text-accent">Pengalaman</h3>
              {EXPERIENCES.map((exp) => (
                <div
                  key={exp.company}
                  className="rounded-2xl border border-line bg-surface/40 p-6 space-y-2"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-display text-2xl leading-none">
                      {exp.role}
                    </p>
                    <span className="label-mono text-muted">{exp.period}</span>
                  </div>
                  <p className="label-mono text-fg/85">{exp.company}</p>
                  <p className="text-sm text-muted text-pretty">{exp.summary}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        </Reveal>
      </div>
    </section>
  );
}
