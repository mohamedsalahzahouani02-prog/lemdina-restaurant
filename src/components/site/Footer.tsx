import { Facebook, Instagram, Phone } from "lucide-react";
import { FACEBOOK, NAV_LINKS, PHONE_DISPLAY, PHONE_TEL } from "@/data/lemdina";

const FOOTER_LINKS = NAV_LINKS.filter((l) => l.label !== "Notre cuisine");

export function Footer() {
  return (
    <footer className="border-t border-border bg-secondary/60 pt-16 pb-28 sm:pb-14">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col items-center text-center">
          <p className="font-display text-3xl tracking-[0.3em]">LEMDINA</p>
          <p className="mt-4 text-[0.7rem] tracking-[0.24em] text-muted-foreground uppercase">
            Cuisine tunisienne • Hospitalité • Saveurs authentiques
          </p>

          <nav
            className="mt-10 flex flex-wrap justify-center gap-x-7 gap-y-3"
            aria-label="Pied de page"
          >
            {FOOTER_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm text-muted-foreground transition-colors hover:text-terracotta"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href={PHONE_TEL}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-terracotta hover:text-terracotta"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              {PHONE_DISPLAY}
            </a>
            <a
              href={FACEBOOK}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="Facebook Lemdina"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card transition-all duration-300 hover:-translate-y-0.5 hover:border-terracotta hover:text-terracotta"
            >
              <Facebook className="h-4 w-4" />
            </a>

            <a
              href="https://www.instagram.com/lemdina.restaurant/?hl=fr"
              target="_blank"
              rel="noreferrer noopener"
              aria-label="Instagram Lemdina"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card transition-all duration-300 hover:-translate-y-0.5 hover:border-terracotta hover:text-terracotta"
            >
              <Instagram className="h-4 w-4" />
            </a>
          </div>
        </div>

        <p className="mt-14 border-t border-border pt-7 text-center text-xs text-muted-foreground">
          © 2026 Lemdina — Tous droits réservés.
        </p>
      </div>
    </footer>
  );
}
