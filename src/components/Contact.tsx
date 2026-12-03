import { useState } from "react";
import { ArrowUpRight, Check, Copy } from "@phosphor-icons/react";
import { useCmsContent } from "../lib/cms";
import { isSafeUrl } from "../lib/sanitize";
import { Reveal } from "./Reveal";

const fallbackEmail = "charlesmarvin4321@gmail.com";
const fallbackSocials = [
  { label: "GitHub", href: "https://github.com/CarlesWebDev" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/carles-marvin-3a01a4336/",
  },
  { label: "Instagram", href: "https://instagram.com/carlsmrvn" },
  { label: "WhatsApp", href: "https://wa.me/6283807362506" },
];

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const { contact } = useCmsContent();

  const email = contact?.email || fallbackEmail;
  const socials = (contact?.socials?.length ? contact.socials : fallbackSocials).filter(
    (s) => isSafeUrl(s.href)
  );

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <section id="kontak" className="section-space border-t border-line">
      <Reveal className="gutter max-w-6xl mx-auto">
        <p className="label-mono text-muted mb-5">Kontak</p>
        <h2
          className="font-display tracking-tight leading-[0.98] max-w-[16ch] text-balance"
          style={{ fontSize: "var(--text-h2)" }}
        >
          {contact?.sectionTitle || "Ada ide? Ceritain aja"}
        </h2>

        <div className="mt-10 flex flex-wrap items-center gap-4 sm:gap-6">
          <a
            href={`mailto:${email}`}
            className="font-display text-2xl sm:text-3xl md:text-5xl text-accent link-underline break-all"
          >
            {email}
          </a>
          <button
            type="button"
            onClick={copy}
            aria-live="polite"
            className="inline-flex items-center gap-2 label-mono h-10 rounded-lg border border-line px-4 hover:border-fg hover:bg-surface active:scale-[0.98] transition-[border-color,background-color,transform] duration-150"
          >
            {copied ? (
              <>
                <Check size={16} weight="regular" aria-hidden="true" />
                Tersalin
              </>
            ) : (
              <>
                <Copy size={16} weight="regular" aria-hidden="true" />
                {contact?.copyLabel || "Salin email"}
              </>
            )}
          </button>
        </div>

        <div className="mt-12 pt-8 border-t border-line flex flex-wrap items-center gap-4 sm:gap-8">
          <span className="label-mono text-muted">Temukan saya di</span>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 label-mono text-fg hover:text-accent transition-colors duration-150"
                >
                  {s.label}
                  <ArrowUpRight size={16} weight="regular" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
