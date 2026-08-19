import { Reveal } from "@/components/motion/Reveal";
import { SPECIAL_MENU } from "@/data/lemdina";

export function SpecialMenu() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div className="relative mx-auto max-w-4xl px-5 sm:px-8">
        <Reveal className="text-center">
          <p className="eyebrow">La spécialité</p>
          <h2 className="mt-4 text-4xl sm:text-5xl">Menu LEMDINA</h2>
          <p className="mt-6 inline-flex items-baseline gap-2 border border-terracotta/40 bg-card px-7 py-3 shadow-soft">
            <span className="font-display text-4xl text-terracotta">75 DT</span>
            <span className="text-xs tracking-[0.2em] text-muted-foreground uppercase">
              / personne
            </span>
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-14">
          <div className="border border-border bg-card p-8 shadow-soft sm:p-14">
            {SPECIAL_MENU.map((block, bi) => (
              <div key={block.title} className={bi > 0 ? "mt-12" : ""}>
                <h3 className="text-center text-xs tracking-[0.32em] text-terracotta uppercase">
                  {block.title}
                </h3>
                <span className="hairline mx-auto mt-4 block h-px w-16" aria-hidden="true" />
                <ul className="mt-6 space-y-3 text-center">
                  {block.items.map((item, i) => (
                    <Reveal key={item} delay={0.03 * i} y={14}>
                      <li className="font-display text-xl leading-snug sm:text-2xl">{item}</li>
                    </Reveal>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
