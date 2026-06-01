"use client";

import { Reveal } from "@/components/ui/Reveal";

type SectionHeadingProps = {
  title: string;
  accent?: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeading({
  title,
  accent,
  description,
  align = "center",
}: SectionHeadingProps) {
  const alignClass =
    align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <Reveal className={`mb-16 max-w-2xl ${alignClass}`}>
      <h2 className="font-display text-4xl font-bold uppercase tracking-tight md:text-5xl">
        {title}{" "}
        {accent && (
          <span className="bg-gradient-to-br from-amber-400 to-yellow-200 bg-clip-text text-transparent">
            {accent}
          </span>
        )}
      </h2>
      {description && (
        <p className="mt-4 text-zinc-400 leading-relaxed">{description}</p>
      )}
    </Reveal>
  );
}
