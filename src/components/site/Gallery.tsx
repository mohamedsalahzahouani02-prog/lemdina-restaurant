import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { Reveal, SectionHeading } from "@/components/motion/Reveal";
import gal6 from "@/assets/gal-6.png";
import gal7 from "@/assets/gal-7.png";
import gal8 from "@/assets/gal-8.png";
import gal9 from "@/assets/gal-9.png";
import gal10 from "@/assets/gal-10.png";

import gal12 from "@/assets/gal-12.png";
import gal13 from "@/assets/gal-13.png";
import gal17 from "@/assets/gal-17.png";
import gal18 from "@/assets/gal-18.png";
import gal19 from "@/assets/gal-19.png";

const IMAGES = [
  {
    src: gal6,
    alt: "Thé à la menthe tunisien servi avec pignons de pin et gâteau",
    ratio: "aspect-square",
  },
  { src: gal7, alt: "Pâtes aux légumes et viande mijotée", ratio: "aspect-square" },
  { src: gal8, alt: "Assida Zgougou et corbeille de fruits frais en salle", ratio: "aspect-3/4" },
  {
    src: gal9,
    alt: "Salon privé du restaurant avec zellige et grande table dressée",
    ratio: "aspect-3/4",
  },
  {
    src: gal10,
    alt: "Table ronde dressée près des grandes fenêtres lumineuses",
    ratio: "aspect-3/4",
  },
  { src: gal12, alt: "Brik tunisien croustillant servi avec citron", ratio: "aspect-3/4" },
  { src: gal13, alt: "Koucha d'agneau sur riz aux fruits secs", ratio: "aspect-3/4" },
  {
    src: gal17,
    alt: "Terrasse extérieure du restaurant au coucher du soleil",
    ratio: "aspect-3/4",
  },
  {
    src: gal18,
    alt: "Table dressée avec petit-déjeuner tunisien et chandelles",
    ratio: "aspect-3/4",
  },
  { src: gal19, alt: "Café turc servi en terrasse avec pâtisserie", ratio: "aspect-3/4" },
];

export function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  const [direction, setDirection] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);

  const goTo = useCallback((index: number, dir: number) => {
    setDirection(dir);
    setOpen((index + IMAGES.length) % IMAGES.length);
  }, []);

  const close = useCallback(() => setOpen(null), []);

  useEffect(() => {
    if (open === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") goTo(open + 1, 1);
      if (e.key === "ArrowLeft") goTo(open - 1, -1);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, close, goTo]);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.changedTouches[0]!.screenX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStart === null || open === null) return;
    const diff = e.changedTouches[0]!.screenX - touchStart;
    if (Math.abs(diff) > 50) {
      goTo(open + (diff < 0 ? 1 : -1), diff < 0 ? 1 : -1);
    }
    setTouchStart(null);
  };

  return (
    <section id="galerie" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Galerie"
          title="Un avant-goût de Lemdina"
        />

        <div className="mt-14 columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
          {IMAGES.map((img, i) => (
            <Reveal key={img.src} delay={0.04 * i}>
              <button
                onClick={() => setOpen(i)}
                className="group relative block w-full cursor-zoom-in overflow-hidden rounded-sm"
                aria-label={`Agrandir : ${img.alt}`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className={`${img.ratio} w-full object-cover transition-transform duration-[900ms] group-hover:scale-[1.05]`}
                />
                <span className="absolute inset-0 flex items-center justify-center bg-ink/0 transition-colors duration-300 group-hover:bg-ink/20">
                  <ZoomIn className="h-8 w-8 text-white opacity-0 drop-shadow-md transition-opacity duration-300 group-hover:opacity-100" />
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open !== null ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label={`Image ${open + 1} sur ${IMAGES.length}`}
            className="fixed inset-0 z-60 flex items-center justify-center bg-ink/95 p-4"
          >
            <button
              onClick={close}
              aria-label="Fermer"
              className="absolute top-4 right-4 z-10 rounded-full bg-white/10 p-2 text-primary-foreground/90 backdrop-blur-sm transition-colors hover:bg-white/20 hover:text-primary-foreground sm:top-6 sm:right-6"
            >
              <X className="h-6 w-6" />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                goTo(open - 1, -1);
              }}
              aria-label="Image précédente"
              className="absolute left-2 z-10 rounded-full bg-white/10 p-2 text-primary-foreground/90 backdrop-blur-sm transition-colors hover:bg-white/20 hover:text-primary-foreground sm:left-6"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                goTo(open + 1, 1);
              }}
              aria-label="Image suivante"
              className="absolute right-2 z-10 rounded-full bg-white/10 p-2 text-primary-foreground/90 backdrop-blur-sm transition-colors hover:bg-white/20 hover:text-primary-foreground sm:right-6"
            >
              <ChevronRight className="h-6 w-6" />
            </button>

            <div
              className="relative max-h-[85svh] max-w-full"
              onClick={(e) => e.stopPropagation()}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <AnimatePresence mode="wait" custom={direction}>
                <motion.img
                  key={IMAGES[open]!.src}
                  custom={direction}
                  initial={{ x: direction > 0 ? 60 : -60, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: direction > 0 ? -60 : 60, opacity: 0 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  src={IMAGES[open]!.src}
                  alt={IMAGES[open]!.alt}
                  className="max-h-[85svh] max-w-full rounded-sm object-contain shadow-2xl"
                />
              </AnimatePresence>
            </div>

            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-primary-foreground/90 backdrop-blur-sm">
              {open + 1} / {IMAGES.length}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
