"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Check, X } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { pricing, type Plan } from "@/lib/content";

function PricingCard({ plan, index }: { plan: Plan; index: number }) {
  const reduced = useReducedMotion();
  const highlighted = plan.highlighted;

  return (
    <Reveal delay={index * 0.1}>
      <motion.article
        whileHover={reduced ? undefined : { y: highlighted ? -4 : -6 }}
        className={`neon-gold-box neon-gold-box-hover relative flex h-full flex-col rounded-2xl bg-zinc-900 p-8 ${
          highlighted ? "neon-gold-box-strong z-10 bg-zinc-800 p-10 lg:scale-105" : ""
        }`}
      >
        {highlighted && (
          <span className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full border border-amber-400 bg-amber-400 px-4 py-1 text-xs font-bold uppercase tracking-wider text-neutral-950 shadow-lg shadow-amber-400/50">
            Mais escolhido
          </span>
        )}
        <h3
          className={`font-display text-2xl font-bold uppercase ${
            highlighted ? "text-amber-400 md:text-3xl" : ""
          }`}
        >
          {plan.name}
        </h3>
        <p className="mt-2 text-sm text-zinc-400">{plan.description}</p>
        <div className="mt-6 flex items-baseline gap-1">
          <span className="text-4xl font-bold md:text-5xl">
            R${plan.price}
          </span>
          <span className="text-sm text-zinc-400">/mês</span>
        </div>
        <ul className="mb-8 mt-8 flex-1 space-y-4 text-sm">
          {plan.features.map((feature) => (
            <li
              key={feature.text}
              className={`flex items-center gap-3 ${
                feature.included ? "text-zinc-200" : "text-zinc-500 opacity-60"
              }`}
            >
              {feature.included ? (
                <Check
                  className={`h-4 w-4 shrink-0 ${
                    highlighted ? "text-amber-400" : "text-red-600"
                  }`}
                />
              ) : (
                <X className="h-4 w-4 shrink-0 text-zinc-600" />
              )}
              {feature.text}
            </li>
          ))}
        </ul>
        <motion.button
          type="button"
          whileTap={reduced ? undefined : { scale: 0.97 }}
          className={`w-full rounded-xl py-3 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-900 ${
            highlighted
              ? "neon-gold-btn font-bold uppercase tracking-wide"
              : plan.id === "pro"
                ? "neon-btn-outline text-red-400"
                : "neon-btn-ghost text-zinc-200 hover:bg-red-600/10"
          }`}
        >
          {plan.cta}
        </motion.button>
      </motion.article>
    </Reveal>
  );
}

export function PricingSection() {
  return (
    <section id="planos" className="bg-neutral-950 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          title={pricing.title}
          accent={pricing.titleAccent}
          description={pricing.description}
        />
        <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-8 lg:grid-cols-3">
          {pricing.plans.map((plan, index) => (
            <PricingCard key={plan.id} plan={plan} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
