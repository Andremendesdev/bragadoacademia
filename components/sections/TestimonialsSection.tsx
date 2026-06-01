"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { testimonials } from "@/lib/content";

export function TestimonialsSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const amount = direction === "left" ? -360 : 360;
    scrollRef.current.scrollBy({ left: amount, behavior: "smooth" });
  };

  return (
    <section className="overflow-hidden bg-zinc-950 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="mb-12 text-center">
          <h2 className="font-display text-4xl font-bold uppercase md:text-5xl">
            {testimonials.title}{" "}
            <span className="text-amber-400">{testimonials.titleAccent}</span>
          </h2>
        </Reveal>

        <div className="relative">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-16 bg-gradient-to-r from-zinc-950 to-transparent md:block" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 hidden w-16 bg-gradient-to-l from-zinc-950 to-transparent md:block" />

          <div className="mb-4 hidden justify-end gap-2 md:flex">
            <button
              type="button"
              onClick={() => scroll("left")}
              aria-label="Depoimento anterior"
              className="neon-btn-ghost flex min-h-11 min-w-11 items-center justify-center rounded-lg text-zinc-400 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scroll("right")}
              aria-label="Próximo depoimento"
              className="neon-btn-ghost flex min-h-11 min-w-11 items-center justify-center rounded-lg text-zinc-400 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <Reveal delay={0.1}>
            <div
              ref={scrollRef}
              className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {testimonials.items.map((item, index) => (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ delay: index * 0.1, duration: 0.4 }}
                  whileHover={reduced ? undefined : { y: -4 }}
                  className="neon-box neon-box-hover min-w-[300px] shrink-0 snap-center rounded-xl bg-zinc-900 p-8 md:min-w-[400px]"
                >
                  <div className="mb-4 flex gap-1 text-amber-400">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-400" />
                    ))}
                  </div>
                  <p className="mb-6 italic leading-relaxed text-zinc-300">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <div className="flex items-center gap-4">
                    <Image
                      src={item.avatar}
                      alt={item.name}
                      width={48}
                      height={48}
                      className="h-12 w-12 rounded-full border-2 border-amber-400 object-cover shadow-md shadow-amber-400/45"
                    />
                    <div>
                      <h4 className="text-sm font-bold">{item.name}</h4>
                      <span className="text-xs text-red-600">{item.plan}</span>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
