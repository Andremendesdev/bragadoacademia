"use client";

import { motion, useReducedMotion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import Link from "next/link";
import { site } from "@/lib/content";

export function WhatsAppFab() {
  const reduced = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1, duration: 0.4 }}
      className="fixed bottom-6 right-6 z-40"
    >
      {!reduced && (
        <>
          <motion.span
            aria-hidden
            className="absolute inset-0 rounded-full bg-red-600"
            animate={{ scale: [1, 1.6, 1], opacity: [0.7, 0, 0.7] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.span
            aria-hidden
            className="absolute inset-0 rounded-full bg-red-500"
            animate={{ scale: [1, 1.35, 1], opacity: [0.5, 0, 0.5] }}
            transition={{
              duration: 1.4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.2,
            }}
          />
        </>
      )}
      <motion.div
        animate={
          reduced
            ? undefined
            : { opacity: [1, 0.72, 1], scale: [1, 1.04, 1] }
        }
        transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
        className="relative rounded-full shadow-lg shadow-red-600/40"
      >
        <Link
          href={site.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contato via WhatsApp"
          className="relative flex h-14 w-14 items-center justify-center rounded-full bg-red-600 text-white transition-transform hover:scale-110 hover:bg-red-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950"
        >
          <MessageCircle className="h-7 w-7" />
        </Link>
      </motion.div>
    </motion.div>
  );
}
