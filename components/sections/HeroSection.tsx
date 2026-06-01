"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ChevronDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { hero } from "@/lib/content";
import { getMotionVariants } from "@/lib/motion";

export function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { staggerContainer, staggerItem } = getMotionVariants(!!reduced);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-dvh flex-col justify-start overflow-hidden pb-40 pt-32 lg:justify-center lg:py-36 xl:py-40"
    >
      <motion.div
        style={reduced ? undefined : { y: imageY }}
        className="absolute inset-0"
      >
        <Image
          src={hero.backgroundImage}
          alt="Academia Bragado — treino de elite"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-950 via-neutral-950/90 to-neutral-950/60" />
      </motion.div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl gap-16 px-8 lg:grid-cols-2 lg:items-center lg:gap-20 lg:px-10 xl:max-w-[90rem] xl:gap-28 xl:px-12">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="text-center lg:max-w-2xl lg:text-left xl:max-w-3xl"
        >
          <motion.p
            variants={staggerItem}
            className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-red-600 lg:mb-8"
          >
            Academia Bragado
          </motion.p>
          <motion.h1
            variants={staggerItem}
            className="font-display text-5xl font-bold uppercase leading-[0.95] tracking-tight md:text-7xl lg:text-7xl lg:leading-[0.92] xl:text-8xl"
          >
            {hero.headline}
            <br />
            <span className="bg-gradient-to-br from-amber-400 to-yellow-200 bg-clip-text text-transparent">
              {hero.headlineAccent}
            </span>
          </motion.h1>
          <motion.p
            variants={staggerItem}
            className="mx-auto mt-8 max-w-xl text-lg font-light leading-relaxed text-zinc-300 md:text-xl lg:mx-0 lg:mt-10 lg:max-w-lg lg:text-xl lg:leading-loose xl:mt-12 xl:max-w-xl"
          >
            {hero.subtitle}
          </motion.p>
          <motion.div
            variants={staggerItem}
            className="mt-12 flex flex-col gap-5 sm:flex-row sm:justify-center lg:mt-14 lg:justify-start lg:gap-6 xl:mt-16"
          >
            <Link
              href={hero.primaryCta.href}
              className="neon-btn rounded-xl px-8 py-4 text-center font-display text-sm font-bold uppercase tracking-wider transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950 lg:px-10 lg:py-5"
            >
              {hero.primaryCta.label}
            </Link>
            <Link
              href={hero.secondaryCta.href}
              className="neon-gold-btn-outline rounded-xl px-8 py-4 text-center font-display text-sm font-bold uppercase tracking-wider focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950 lg:px-10 lg:py-5"
            >
              {hero.secondaryCta.label}
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="neon-gold-box neon-gold-box-strong mx-auto mt-2 w-full max-w-sm rounded-2xl bg-zinc-900/80 p-10 backdrop-blur-md lg:mx-0 lg:ml-auto lg:mt-0 lg:max-w-md lg:p-12 xl:max-w-lg"
        >
          <p className="mb-8 text-xs font-semibold uppercase tracking-[0.2em] text-amber-400 lg:mb-10">
            Números que importam
          </p>
          <div className="space-y-8 lg:space-y-10">
            {hero.heroStats.map((stat) => (
              <div
                key={stat.label}
                className="border-b border-white/5 pb-8 last:border-0 last:pb-0 lg:pb-10"
              >
                <p className="font-display text-4xl font-bold text-white lg:text-5xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm text-zinc-400 lg:mt-3 lg:text-base">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-zinc-500 lg:bottom-12 xl:bottom-14"
      >
        <motion.div
          animate={reduced ? undefined : { y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="h-8 w-8" aria-hidden />
        </motion.div>
      </motion.div>
    </section>
  );
}
