"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useBookingModal } from "@/components/providers/BookingModalProvider";
import { modalities } from "@/lib/content";

export function ModalitiesSection() {
  const { openModal } = useBookingModal();
  const reduced = useReducedMotion();

  return (
    <section id="modalidades" className="bg-zinc-950 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            title={modalities.title}
            accent={modalities.titleAccent}
            description={modalities.description}
            align="left"
          />
          <Reveal>
            <motion.button
              type="button"
              onClick={openModal}
              whileHover={reduced ? undefined : { x: 4 }}
              className="neon-gold-btn-outline flex shrink-0 items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold uppercase tracking-wide focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              {modalities.cta}
              <ArrowRight className="h-4 w-4" />
            </motion.button>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {modalities.items.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.08}>
              <motion.article
                whileHover={reduced ? undefined : { y: -8 }}
                transition={{ type: "spring", stiffness: 300, damping: 24 }}
                className="neon-box neon-box-hover group relative h-80 cursor-pointer overflow-hidden rounded-xl bg-zinc-900"
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className="object-cover opacity-40 transition-opacity duration-300 group-hover:opacity-20"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h3 className="font-display text-2xl font-bold uppercase text-white transition-colors group-hover:text-amber-400">
                    {item.title}
                  </h3>
                  <p className="mt-2 translate-y-4 text-sm text-zinc-400 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    {item.description}
                  </p>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
