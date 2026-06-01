"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useBookingModal } from "@/components/providers/BookingModalProvider";
import { mobileMenu } from "@/lib/motion";
import { navLinks, site } from "@/lib/content";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { openModal } = useBookingModal();
  const reduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const closeMobile = () => setMobileOpen(false);

  return (
    <motion.header
      initial={false}
      animate={reduced ? undefined : { opacity: 1 }}
      className={`fixed inset-x-0 top-0 z-50 border-b-2 border-red-500 shadow-lg shadow-red-500/40 backdrop-blur-xl transition-all duration-300 ${
        scrolled
          ? "bg-neutral-950/95 shadow-red-500/30"
          : "bg-neutral-950/40 shadow-red-500/25"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-6 lg:px-8">
        <Link
          href="#"
          className="group font-display text-lg font-black uppercase tracking-[0.2em] text-white md:text-xl"
        >
          {site.name.toUpperCase()}
          <span className="text-red-600 transition-colors duration-300 group-hover:text-amber-400">
            .
          </span>
          <span className="block font-sans text-[10px] font-light tracking-[0.35em] text-zinc-400 transition-colors duration-300 group-hover:text-white md:text-xs md:tracking-[0.4em]">
            {site.tagline.toUpperCase()}
          </span>
        </Link>

        <nav className="hidden items-center gap-10 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="relative py-2 text-xs font-semibold uppercase tracking-[0.15em] text-zinc-300 transition-colors duration-300 hover:text-white after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:bg-red-600 after:transition-transform after:duration-300 hover:after:scale-x-100"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <motion.button
            type="button"
            onClick={openModal}
            whileHover={reduced ? undefined : { scale: 1.05 }}
            whileTap={reduced ? undefined : { scale: 0.95 }}
            className="neon-btn-outline rounded-lg px-5 py-2 text-[11px] font-bold uppercase tracking-[0.15em] focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950"
          >
            Aula experimental
          </motion.button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="flex min-h-11 min-w-11 items-center justify-center rounded-lg text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600 md:hidden"
          aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            variants={mobileMenu}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="border-b-2 border-red-500 bg-neutral-950/95 px-6 py-8 shadow-lg shadow-red-500/20 backdrop-blur-2xl md:hidden"
          >
            <nav className="flex flex-col gap-6 text-center">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMobile}
                  className="text-sm font-semibold uppercase tracking-widest text-zinc-300 transition-colors hover:text-red-600"
                >
                  {link.label}
                </Link>
              ))}
              <motion.button
                type="button"
                onClick={() => {
                  closeMobile();
                  openModal();
                }}
                whileTap={reduced ? undefined : { scale: 0.97 }}
                className="neon-btn-outline mt-4 w-full rounded-lg py-3 text-xs font-bold uppercase tracking-widest"
              >
                Aula experimental
              </motion.button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
