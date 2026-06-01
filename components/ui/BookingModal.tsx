"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { useBookingModal } from "@/components/providers/BookingModalProvider";
import { bookingModal } from "@/lib/content";
import { getMotionVariants, modalBackdrop } from "@/lib/motion";

export function BookingModal() {
  const { isOpen, closeModal } = useBookingModal();
  const reduced = useReducedMotion();
  const { modalContent } = getMotionVariants(!!reduced);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeModal();
    };

    if (isOpen) {
      document.addEventListener("keydown", onKeyDown);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, closeModal]);

  useEffect(() => {
    if (!isOpen) {
      setSubmitted(false);
    }
  }, [isOpen]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    window.setTimeout(() => {
      closeModal();
    }, 1800);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
          variants={modalBackdrop}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={closeModal}
        >
          <motion.div
            variants={modalContent}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-md rounded-2xl bg-zinc-900 p-8 neon-box-strong"
          >
            <button
              type="button"
              onClick={closeModal}
              aria-label="Fechar modal"
              className="absolute right-4 top-4 flex min-h-11 min-w-11 items-center justify-center rounded-lg text-zinc-400 transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
            >
              <X className="h-5 w-5" />
            </button>

            <h3
              id="booking-modal-title"
              className="font-display text-2xl font-bold uppercase"
            >
              {bookingModal.title}{" "}
              <span className="text-red-600">{bookingModal.titleAccent}</span>
            </h3>
            <p className="mt-2 text-sm text-zinc-400">
              {bookingModal.description}
            </p>

            {submitted ? (
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-8 rounded-lg border border-green-500/30 bg-green-500/10 px-4 py-6 text-center text-sm text-green-400"
                role="status"
              >
                {bookingModal.success}
              </motion.p>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="booking-name"
                    className="mb-1 block text-xs uppercase tracking-wider text-zinc-400"
                  >
                    Nome completo
                  </label>
                  <input
                    id="booking-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    className="neon-input w-full rounded-lg bg-neutral-950 px-4 py-3 text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                  />
                </div>
                <div>
                  <label
                    htmlFor="booking-phone"
                    className="mb-1 block text-xs uppercase tracking-wider text-zinc-400"
                  >
                    WhatsApp
                  </label>
                  <input
                    id="booking-phone"
                    name="phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    className="neon-input w-full rounded-lg bg-neutral-950 px-4 py-3 text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                  />
                </div>
                <div>
                  <label
                    htmlFor="booking-modality"
                    className="mb-1 block text-xs uppercase tracking-wider text-zinc-400"
                  >
                    Modalidade de interesse
                  </label>
                  <select
                    id="booking-modality"
                    name="modality"
                    className="neon-input w-full appearance-none rounded-lg bg-neutral-950 px-4 py-3 text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                  >
                    {bookingModal.modalities.map((modality) => (
                      <option key={modality} value={modality}>
                        {modality}
                      </option>
                    ))}
                  </select>
                </div>
                <motion.button
                  type="submit"
                  whileTap={reduced ? undefined : { scale: 0.97 }}
                  className="neon-btn mt-4 w-full rounded-lg py-4 text-sm font-bold uppercase tracking-wide focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-900"
                >
                  {bookingModal.submit}
                </motion.button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
