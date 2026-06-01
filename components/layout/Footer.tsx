import Link from "next/link";
import { footer, navLinks } from "@/lib/content";

export function Footer() {
  return (
    <footer className="neon-divider border-t bg-neutral-950 py-10 shadow-inner shadow-red-500/10">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-6 md:flex-row md:justify-between">
        <nav className="flex flex-wrap justify-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-xs font-semibold uppercase tracking-widest text-zinc-500 transition-colors hover:text-red-500"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <p className="text-center text-sm text-zinc-500">{footer.copyright}</p>
      </div>
    </footer>
  );
}
