import { AnimatePresence, motion, useScroll, useMotionValueEvent } from "motion/react";
import { Menu, Phone, X } from "lucide-react";
import { useState } from "react";
import { NAV_LINKS, PHONE_DISPLAY, PHONE_TEL } from "@/data/lemdina";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 40));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-border/70 bg-background/85 py-3 backdrop-blur-xl"
          : "border-b border-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <a
          href="#accueil"
          className={`font-display text-2xl tracking-[0.28em] transition-colors ${
            scrolled ? "text-foreground" : "text-white"
          }`}
          style={{ textShadow: scrolled ? "none" : "0 2px 12px rgba(0,0,0,0.5)" }}
        >
          LEMDINA
        </a>

        <nav aria-label="Navigation principale" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`group relative text-[0.8rem] tracking-wide transition-colors ${
                scrolled
                  ? "text-muted-foreground hover:text-foreground"
                  : "text-white/95 hover:text-white"
              }`}
              style={scrolled ? undefined : { textShadow: "0 2px 10px rgba(0,0,0,0.45)" }}
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-terracotta transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={PHONE_TEL}
            className={`hidden items-center gap-2 rounded-full px-6 py-2.5 text-[0.75rem] tracking-[0.18em] uppercase transition-all duration-300 hover:-translate-y-0.5 sm:inline-flex ${
              scrolled
                ? "bg-primary text-primary-foreground hover:bg-bordeaux/90"
                : "border border-primary-foreground/60 text-primary-foreground hover:bg-primary-foreground hover:text-ink"
            }`}
          >
            <Phone className="h-3.5 w-3.5" /> Appeler
          </a>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Ouvrir le menu"
            className={`lg:hidden ${scrolled ? "text-foreground" : "text-primary-foreground"}`}
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-background lg:hidden"
          >
            <div className="flex items-center justify-between px-5 py-5">
              <span className="font-display text-2xl tracking-[0.28em]">LEMDINA</span>
              <button type="button" onClick={() => setOpen(false)} aria-label="Fermer le menu">
                <X className="h-6 w-6" />
              </button>
            </div>
            <nav className="flex flex-col px-5 pt-6" aria-label="Navigation mobile">
              {NAV_LINKS.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + i * 0.05, duration: 0.4 }}
                  className="border-b border-border/60 py-4 font-display text-3xl"
                >
                  {l.label}
                </motion.a>
              ))}
              <a
                href={PHONE_TEL}
                className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-4 text-sm tracking-[0.18em] text-primary-foreground uppercase"
              >
                <Phone className="h-4 w-4" /> {PHONE_DISPLAY}
              </a>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
