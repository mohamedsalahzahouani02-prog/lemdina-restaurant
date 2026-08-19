import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import heroImg from "@/assets/lemdina-restaurant.png";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "12%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.08]);

  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <>
      <section id="accueil" ref={ref} className="relative h-[100svh] min-h-[620px] overflow-hidden">
        <motion.div style={{ y, scale }} className="absolute inset-0">
          <img
            src={heroImg}
            alt="Façade nocturne du restaurant Lemdina à Tunis, éclairée de violet"
            width={1920}
            height={1280}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/60 to-ink/85" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,oklch(0.238_0.017_60/0.55)_100%)]" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3, duration: 1 }}
          className="absolute inset-x-0 bottom-8 z-10 px-6 text-center text-[0.65rem] tracking-[0.3em] text-primary-foreground/80 uppercase"
          style={{ textShadow: "0 1px 10px oklch(0.238 0.017 60 / 0.6)" }}
        >
          Cuisine tunisienne • Petit déjeuner • Déjeuner • Dîner
        </motion.p>
      </section>

      <section className="bg-cream px-6 py-16 text-center sm:py-20">
        <motion.span
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease }}
          className="mx-auto block h-px w-32 bg-gold/80"
          aria-hidden="true"
        />

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease }}
          className="mx-auto mt-8 max-w-xl text-base leading-relaxed text-ink/90 sm:text-lg"
        >
          L'authenticité de la cuisine tunisienne, dans un cadre chaleureux et élégant.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.9, ease }}
          className="mt-10 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row"
        >
          <a
            href="#menu"
            className="w-full rounded-full bg-terracotta px-9 py-4 text-center text-[0.75rem] tracking-[0.2em] text-accent-foreground uppercase shadow-lift transition-all duration-300 hover:-translate-y-0.5 hover:bg-bordeaux sm:w-auto"
          >
            Découvrir le menu
          </a>
        </motion.div>
      </section>
    </>
  );
}
