import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useScroll } from "motion/react";
import { List, Moon, Sun, X } from "@phosphor-icons/react";

const navLinks = [
  { name: "Karya", href: "/#karya" },
  { name: "Sertifikat", href: "/#sertifikat" },
  { name: "Tentang", href: "/#tentang" },
  { name: "Kontak", href: "/#kontak" },
];

function getInitialTheme(): "light" | "dark" {
  if (typeof document === "undefined") return "light";
  if (document.documentElement.classList.contains("dark")) return "dark";
  if (document.documentElement.classList.contains("light")) return "light";
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark">(getInitialTheme);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    const root = document.documentElement;
    root.classList.remove("light", "dark");
    root.classList.add(next);
    localStorage.setItem("theme", next);

    const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (meta) {
      meta.content = next === "dark" ? "#0c0c0c" : "#f4f1ea";
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={theme === "dark" ? "Ganti ke mode terang" : "Ganti ke mode gelap"}
      className="w-9 h-9 rounded-lg flex items-center justify-center border border-line text-muted hover:text-fg hover:border-fg transition-colors duration-150"
    >
      {theme === "dark" ? (
        <Sun size={16} weight="regular" aria-hidden="true" />
      ) : (
        <Moon size={16} weight="regular" aria-hidden="true" />
      )}
    </button>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-bg/90 backdrop-blur-md border-b border-line">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:bg-fg focus:text-bg label-mono"
      >
        Langsung ke konten
      </a>

      <nav aria-label="Navigasi utama" className="gutter max-w-6xl mx-auto h-16 flex justify-between items-center gap-4">
        <Link
          to="/"
          viewTransition
          translate="no"
          className="font-display text-2xl tracking-tight hover:text-accent transition-colors shrink-0"
        >
          Carles Marvin
        </Link>

        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((l) => (
            <Link
              key={l.name}
              to={l.href}
              viewTransition
              className="label-mono text-muted hover:text-fg transition-colors duration-150"
            >
              {l.name}
            </Link>
          ))}
          <div className="flex items-center gap-3 pl-4 border-l border-line">
            <ThemeToggle />
            <Link
              to="/#kontak"
              viewTransition
              className="label-mono h-9 px-4 rounded-lg inline-flex items-center bg-fg text-bg hover:bg-accent hover:text-bg active:scale-[0.98] transition-[background-color,color,transform] duration-150"
            >
              Ngobrol yuk
            </Link>
          </div>
        </div>

        <div className="flex md:hidden items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="w-9 h-9 rounded-lg flex items-center justify-center border border-line text-fg hover:border-fg transition-colors duration-150"
            aria-expanded={open}
            aria-controls="mobile-nav-drawer"
            aria-label={open ? "Tutup menu" : "Buka menu"}
          >
            {open ? <X size={16} weight="regular" aria-hidden="true" /> : <List size={16} weight="regular" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <motion.div
        style={{ scaleX: scrollYProgress }}
        aria-hidden="true"
        className="h-[2px] bg-accent origin-left"
      />

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden gutter border-t border-line bg-bg overscroll-contain"
          >
            <div className="pb-6 pt-4 flex flex-col gap-2">
              {navLinks.map((l) => (
                <Link
                  key={l.name}
                  to={l.href}
                  viewTransition
                  onClick={() => setOpen(false)}
                  className="label-mono py-2 text-muted hover:text-fg transition-colors duration-150"
                >
                  {l.name}
                </Link>
              ))}
              <Link
                to="/#kontak"
                viewTransition
                onClick={() => setOpen(false)}
                className="label-mono mt-2 h-11 px-4 rounded-lg inline-flex items-center justify-center bg-fg text-bg hover:bg-accent transition-colors duration-150"
              >
                Ngobrol yuk
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
