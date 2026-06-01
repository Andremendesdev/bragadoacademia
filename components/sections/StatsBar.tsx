"use client";

import { motion, useInView, useReducedMotion, useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { stats } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";

function AnimatedCounter({
  value,
  suffix,
  reduced,
}: {
  value: number;
  suffix: string;
  reduced: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const [display, setDisplay] = useState(reduced ? value : 0);
  const spring = useSpring(0, { stiffness: 80, damping: 20 });

  useEffect(() => {
    if (reduced) {
      setDisplay(value);
      return;
    }

    if (isInView) {
      spring.set(value);
    }
  }, [isInView, value, spring, reduced]);

  useEffect(() => {
    if (reduced) return;

    const unsubscribe = spring.on("change", (latest) => {
      setDisplay(Math.round(latest));
    });

    return unsubscribe;
  }, [spring, reduced]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

export function StatsBar() {
  const reduced = useReducedMotion();

  return (
    <section className="neon-divider border-y bg-zinc-900/50 py-12 shadow-inner shadow-red-500/10">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 md:grid-cols-4">
        {stats.map((stat, index) => (
          <Reveal key={stat.label} delay={index * 0.05}>
            <motion.div
              whileHover={reduced ? undefined : { y: -4 }}
              className="neon-gold-box neon-gold-box-hover rounded-2xl px-4 py-6 text-center"
            >
              <p className="font-display text-4xl font-bold text-amber-400 md:text-5xl">
                <AnimatedCounter
                  value={stat.value}
                  suffix={stat.suffix}
                  reduced={!!reduced}
                />
              </p>
              <p className="mt-2 text-xs font-medium uppercase tracking-widest text-zinc-500">
                {stat.label}
              </p>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
