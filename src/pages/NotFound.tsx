import { Link } from "react-router-dom";
import { ArrowLeft } from "@phosphor-icons/react";
import { useMeta } from "../useMeta";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function NotFound() {
  useMeta("404 — Carles Marvin");

  return (
    <>
      <Navbar />
      <main
        id="main-content"
        className="min-h-[80svh] flex flex-col justify-center gutter max-w-6xl mx-auto pt-24"
      >
        <p className="label-mono text-muted">404</p>
        <h1
          className="font-display tracking-tight leading-[0.95] mt-4 text-balance"
          style={{ fontSize: "var(--text-hero)" }}
        >
          Halaman ini nggak ada
        </h1>
        <Link
          to="/"
          viewTransition
          className="inline-flex items-center gap-2 label-mono text-accent mt-8 self-start hover:underline"
        >
          <ArrowLeft size={16} weight="regular" aria-hidden="true" />
          Kembali ke beranda
        </Link>
      </main>
      <Footer />
    </>
  );
}
