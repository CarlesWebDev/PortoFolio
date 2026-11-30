import { Link } from "react-router-dom";
import { useCmsContent } from "../lib/cms";

export default function Footer() {
  const { settings } = useCmsContent();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-surface/50">
      <div className="gutter max-w-6xl mx-auto py-14 md:py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <Link
            to="/"
            viewTransition
            translate="no"
            className="font-display leading-none tracking-tight block hover:text-accent transition-colors"
            style={{ fontSize: "clamp(2.5rem, 8vw, 6rem)" }}
          >
            Carles Marvin
          </Link>

          <nav aria-label="Navigasi footer" className="flex flex-wrap gap-x-6 gap-y-2">
            <Link to="/#karya" viewTransition className="label-mono text-muted hover:text-fg transition-colors">
              Karya
            </Link>
            <Link to="/#sertifikat" viewTransition className="label-mono text-muted hover:text-fg transition-colors">
              Sertifikat
            </Link>
            <Link to="/#tentang" viewTransition className="label-mono text-muted hover:text-fg transition-colors">
              Tentang
            </Link>
            <Link to="/#kontak" viewTransition className="label-mono text-muted hover:text-fg transition-colors">
              Kontak
            </Link>
          </nav>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row justify-between gap-6 border-t border-line pt-8">
          <div className="flex flex-col gap-1.5">
            <p className="label-mono text-muted">Tangerang Selatan, Indonesia</p>
            <a
              href="mailto:charlesmarvin4321@gmail.com"
              className="label-mono text-fg hover:text-accent transition-colors"
            >
              charlesmarvin4321@gmail.com
            </a>
          </div>

          <div className="flex flex-col gap-1.5 sm:text-right">
            <p className="label-mono text-muted">© {year} Carles Marvin</p>
            {settings?.footer_text && (
              <p className="label-mono text-muted">{settings.footer_text}</p>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
