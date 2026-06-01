"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";
import { useBookingModal } from "@/components/providers/BookingModalProvider";
import { cta } from "@/lib/content";

export function CtaSection() {
  const { openModal } = useBookingModal();
  const reduced = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-red-600 py-24 shadow-2xl shadow-red-500/50">
      <div className="absolute inset-0 bg-gradient-to-br from-red-600 via-red-700 to-red-800 opacity-90" />
      <div className="absolute inset-0 shadow-inner shadow-red-500/30" />
      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <Reveal>
          <div className="neon-gold-box-strong rounded-3xl bg-red-700/20 p-10 backdrop-blur-sm md:p-14">
            <h2 className="font-display text-4xl font-bold uppercase text-white md:text-6xl lg:text-7xl">
              {cta.title}
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-white/80 md:text-xl">
              {cta.description}
            </p>
            <motion.button
              type="button"
              onClick={openModal}
              whileHover={reduced ? undefined : { scale: 1.05 }}
              whileTap={reduced ? undefined : { scale: 0.97 }}
              className="neon-gold-btn mt-10 rounded-xl px-10 py-5 font-display text-lg font-bold uppercase tracking-wider focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-red-600"
            >
              {cta.button}
            </motion.button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
