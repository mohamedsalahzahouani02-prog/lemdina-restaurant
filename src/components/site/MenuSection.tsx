import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { SectionHeading } from "@/components/motion/Reveal";
import { MENU } from "@/data/lemdina";

export function MenuSection() {
  const [active, setActive] = useState(MENU[0]!.id);
  const category = MENU.find((c) => c.id === active) ?? MENU[0]!;

  return (
    <section id="menu" className="bg-secondary/50 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Carte"
          title="Notre carte café & snacking"
          intro="Cafés, thés, jus frais, sandwichs, pizzas et douceurs — servis toute la journée."
        />

        <div
          role="tablist"
          aria-label="Catégories du menu"
          className="mt-12 -mx-5 flex snap-x gap-2 overflow-x-auto px-5 pb-3 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0"
        >
          {MENU.map((c) => {
            const isActive = c.id === active;
            return (
              <button
                key={c.id}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(c.id)}
                className={`relative shrink-0 snap-start rounded-full border px-5 py-2.5 text-[0.72rem] tracking-[0.14em] uppercase transition-all duration-300 ${
                  isActive
                    ? "border-terracotta bg-terracotta text-accent-foreground"
                    : "border-border bg-card text-muted-foreground hover:border-terracotta/50 hover:text-foreground"
                }`}
              >
                {c.label}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={category.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="mt-12 grid gap-4 sm:grid-cols-2"
          >
            {category.items.map((item, i) => (
              <motion.article
                key={item.name + i}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.04 * i, duration: 0.45 }}
                className="group flex items-start justify-between gap-6 border border-border bg-card p-6 transition-all duration-400 hover:-translate-y-1 hover:border-terracotta/50 hover:shadow-soft"
              >
                <div className="min-w-0">
                  <h3 className="text-xl leading-snug transition-colors group-hover:text-terracotta">
                    {item.name}
                  </h3>
                  {item.description ? (
                    <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  ) : null}
                </div>
                <p className="shrink-0 font-display text-lg whitespace-nowrap text-terracotta">
                  {item.price}
                </p>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
