import { Reveal } from "@/components/motion/Reveal";
import interiorAsset from "@/assets/lemdina-interior.png";
import spreadAsset from "@/assets/lemdina-spread.png";

const HIGHLIGHTS = [
  "Cuisine tunisienne",
  "Produits savoureux",
  "Portions généreuses",
  "Service attentionné",
  "Cadre calme",
  "Accueil chaleureux",
];

export function Intro() {
  return (
    <section id="cuisine" className="relative overflow-hidden py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-20">
        <div className="relative">
          <Reveal className="overflow-hidden rounded-sm">
            <img
              src={interiorAsset}
              alt="Intérieur élégant du restaurant Lemdina avec lustres et zellige traditionnel"
              loading="lazy"
              width={1280}
              height={960}
              className="aspect-4/3 w-full object-cover transition-transform duration-[1200ms] hover:scale-[1.04]"
            />
          </Reveal>
          <Reveal
            delay={0.15}
            className="relative -mt-16 ml-auto w-2/3 overflow-hidden rounded-sm border-4 border-background shadow-lift lg:-mr-10"
          >
            <img
              src={spreadAsset}
              alt="Table généreuse de spécialités tunisiennes au restaurant Lemdina"
              loading="lazy"
              width={1280}
              height={960}
              className="aspect-square w-full object-cover transition-transform duration-[1200ms] hover:scale-[1.05]"
            />
          </Reveal>
        </div>

        <div>
          <Reveal>
            <p className="eyebrow">Bienvenue</p>
            <h2 className="mt-4 text-4xl leading-[1.1] sm:text-5xl">Bienvenue chez Lemdina</h2>
            <span className="hairline mt-6 block h-px w-24" aria-hidden="true" />
            <p className="mt-7 text-lg leading-relaxed text-muted-foreground">
              Lemdina vous invite à découvrir une cuisine tunisienne généreuse et authentique,
              servie dans un cadre agréable, calme et chaleureux.
            </p>
          </Reveal>

          <ul className="mt-10 grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {HIGHLIGHTS.map((h, i) => (
              <Reveal as="div" key={h} delay={0.06 * i}>
                <li className="flex items-center gap-3 border-b border-border/70 pb-3 text-sm tracking-wide">
                  <span className="h-1.5 w-1.5 rotate-45 bg-terracotta" aria-hidden="true" />
                  {h}
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
