import { Reveal, SectionHeading } from "@/components/motion/Reveal";
import { Clock } from "lucide-react";
import { HOURS } from "@/data/lemdina";

export function OpeningHours() {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <SectionHeading eyebrow="Informations" title="Horaires d'ouverture" />

        <Reveal delay={0.1} className="mt-12">
          <div className="border border-border bg-card p-6 shadow-soft sm:p-10">
            <p className="flex items-center gap-2 text-[0.7rem] tracking-[0.26em] text-muted-foreground uppercase">
              <Clock className="h-4 w-4 text-terracotta" strokeWidth={1.5} aria-hidden="true" />
              Semaine
            </p>
            <ul className="mt-6">
              {HOURS.map((h) => (
                <li
                  key={h.day}
                  className={`grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 border-b border-border/70 py-4 last:border-0 ${
                    h.highlight ? "-mx-4 bg-terracotta/8 px-4" : ""
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <span className="truncate font-display text-xl">{h.day}</span>
                    {h.highlight ? (
                      <span className="shrink-0 rounded-full bg-terracotta px-2.5 py-1 text-[0.6rem] tracking-[0.16em] text-accent-foreground uppercase">
                        Tard
                      </span>
                    ) : null}
                  </span>
                  <span
                    className={`shrink-0 text-sm tracking-wide ${
                      h.closed
                        ? "text-muted-foreground"
                        : h.highlight
                          ? "text-terracotta"
                          : "text-foreground"
                    }`}
                  >
                    {h.time}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
