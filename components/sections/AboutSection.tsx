"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Brain, Dumbbell, HeartPulse } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { about } from "@/lib/content";

const icons = {
  forca: Dumbbell,
  disciplina: Brain,
  saude: HeartPulse,
} as const;

export function AboutSection() {
  const reduced = useReducedMotion();
  const featured = about.pillars.find((p) => p.featured)!;
  const others = about.pillars.filter((p) => !p.featured);

  return (
    <section id="sobre" className="bg-neutral-950 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          title={about.title}
          accent={about.titleAccent}
          description={about.description}
        />

        <div className="grid gap-6 lg:grid-cols-3 lg:grid-rows-2">
          <Reveal className="lg:col-span-2 lg:row-span-2">
            <motion.article
              whileHover={reduced ? undefined : { y: -6 }}
              className="neon-box neon-box-hover flex h-full flex-col justify-between rounded-2xl bg-zinc-900 p-8 md:p-10"
            >
              <div>
                <div className="neon-icon-box mb-6 flex h-14 w-14 items-center justify-center text-red-500">
                  <Dumbbell className="h-7 w-7" />
                </div>
                <h3 className="font-display text-3xl font-bold uppercase md:text-4xl">
                  {featured.title}
                </h3>
                <p className="mt-4 max-w-lg text-zinc-400 leading-relaxed">
                  {featured.description}
                </p>
              </div>
              <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-amber-400">
                Diferencial Bragado
              </p>
            </motion.article>
          </Reveal>

          {others.map((pillar, index) => {
            const Icon = icons[pillar.id as keyof typeof icons];
            return (
              <Reveal key={pillar.id} delay={(index + 1) * 0.08}>
                <motion.article
                  whileHover={reduced ? undefined : { y: -6 }}
                  className="neon-gold-box neon-gold-box-hover h-full rounded-2xl bg-zinc-900 p-8"
                >
                  <div className="neon-gold-icon-box mb-6 flex h-12 w-12 items-center justify-center text-amber-400">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-display text-2xl font-bold uppercase">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    {pillar.description}
                  </p>
                </motion.article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
