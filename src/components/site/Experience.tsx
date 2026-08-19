import { Reveal, SectionHeading } from "@/components/motion/Reveal";
import { HandHeart, Soup, Sparkles, Sofa } from "lucide-react";

const CARDS = [
  {
    icon: Soup,
    title: "Cuisine tunisienne",
    text: "Découvrez les saveurs authentiques de la Tunisie.",
  },
  { icon: HandHeart, title: "Hospitalité", text: "Un service accueillant et attentionné." },
  { icon: Sofa, title: "Cadre agréable", text: "Une salle spacieuse, calme et confortable." },
  {
    icon: Sparkles,
    title: "Saveurs généreuses",
    text: "Des plats copieux préparés pour partager un véritable moment de plaisir.",
  },
];

export function Experience() {
  return (
    <section className="bg-secondary/50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow="L'expérience" title="Une expérience qui se savoure" />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CARDS.map((c, i) => (
            <Reveal key={c.title} delay={0.08 * i}>
              <article className="group h-full border border-border bg-card p-8 transition-all duration-500 hover:-translate-y-1.5 hover:border-terracotta/50 hover:shadow-lift">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-terracotta/35 text-terracotta transition-all duration-500 group-hover:bg-terracotta group-hover:text-accent-foreground">
                  <c.icon className="h-5 w-5" strokeWidth={1.4} />
                </span>
                <h3 className="mt-6 text-2xl">{c.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{c.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
