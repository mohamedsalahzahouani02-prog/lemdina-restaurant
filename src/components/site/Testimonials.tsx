import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, MapPin, Quote, Star } from "lucide-react";
import { useState } from "react";
import { SectionHeading } from "@/components/motion/Reveal";
import { TESTIMONIALS } from "@/data/lemdina";

const GOOGLE_REVIEWS_URL =
  "https://search.google.com/local/writereview?placeid=ChIJIwMKskE1_RIRlZ8rnDumPts";
export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const t = TESTIMONIALS[index]!;

  const go = (d: number) => {
    setDir(d);
    setIndex((i) => (i + d + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  return (
    <section id="avis" className="py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <SectionHeading eyebrow="Avis clients" title="Ils sont passés chez Lemdina" />

        <div className="relative mt-14 min-h-[300px] border border-border bg-card p-8 shadow-soft sm:p-14">
          <Quote className="h-8 w-8 text-terracotta/35" strokeWidth={1.2} aria-hidden="true" />
          <AnimatePresence mode="wait" custom={dir}>
            <motion.blockquote
              key={index}
              initial={{ opacity: 0, x: dir * 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: dir * -40 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6"
            >
              <div className="flex gap-1" aria-label="5 étoiles sur 5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-gold text-gold" aria-hidden="true" />
                ))}
              </div>
              <p className="mt-6 font-display text-2xl leading-relaxed sm:text-3xl">
                « {t.quote} »
              </p>
              <footer className="mt-8 text-[0.72rem] tracking-[0.26em] text-muted-foreground uppercase">
                {t.name}
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>

        <div className="mt-8 flex items-center justify-between">
          <div className="flex gap-2">
            {TESTIMONIALS.map((item, i) => (
              <button
                key={item.name}
                aria-label={`Avis ${i + 1}`}
                onClick={() => {
                  setDir(i > index ? 1 : -1);
                  setIndex(i);
                }}
                className={`h-1.5 rounded-full transition-all duration-400 ${
                  i === index ? "w-8 bg-terracotta" : "w-3 bg-border hover:bg-terracotta/50"
                }`}
              />
            ))}
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => go(-1)}
              aria-label="Avis précédent"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border transition-all duration-300 hover:border-terracotta hover:text-terracotta"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() => go(1)}
              aria-label="Avis suivant"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border transition-all duration-300 hover:border-terracotta hover:text-terracotta"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-10 flex justify-center">
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-2 rounded-full border border-terracotta bg-terracotta px-7 py-3.5 text-sm font-medium tracking-[0.12em] text-primary-foreground uppercase transition-all duration-300 hover:-translate-y-0.5 hover:bg-transparent hover:text-terracotta"
          >
            <MapPin className="h-4 w-4" aria-hidden="true" />
            Laisser un avis
          </a>
        </div>
      </div>
    </section>
  );
}
