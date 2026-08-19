import { Reveal, SectionHeading } from "@/components/motion/Reveal";
import { Accessibility, CarFront, MapPin, ParkingCircle, Phone } from "lucide-react";
import { PHONE_DISPLAY, PHONE_TEL } from "@/data/lemdina";

const PRACTICAL = [
  { icon: ParkingCircle, text: "Parking gratuit" },
  { icon: CarFront, text: "Parking gratuit dans la rue" },
  { icon: CarFront, text: "Stationnement facile" },
  { icon: Accessibility, text: "Entrée accessible en fauteuil roulant" },
];

export function Location() {
  return (
    <section id="contact" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading eyebrow="Contact" title="Nous trouver & nous joindre" />

        <div className="mt-14 grid gap-8 lg:grid-cols-2 lg:gap-12">
          <Reveal>
            <div className="h-full border border-border bg-card p-8 shadow-soft sm:p-10">
              <h3 className="font-display text-3xl tracking-[0.2em]">LEMDINA</h3>
              <span className="hairline mt-5 block h-px w-20" aria-hidden="true" />

              <div className="mt-8 space-y-4">
                <a
                  href={PHONE_TEL}
                  className="group flex items-center gap-3 text-lg transition-colors hover:text-terracotta"
                >
                  <Phone
                    className="h-4 w-4 text-terracotta transition-transform duration-500 group-hover:rotate-12"
                    aria-hidden="true"
                  />
                  {PHONE_DISPLAY}
                </a>
              </div>

              <ul className="mt-10 space-y-3">
                {PRACTICAL.map((p) => (
                  <li key={p.text} className="flex items-center gap-3 text-sm">
                    <p.icon
                      className="h-4 w-4 shrink-0 text-olive"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <span className="min-w-0">{p.text}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-10 border-t border-border pt-6 text-xs leading-relaxed text-muted-foreground">
                Retrouvez Lemdina sur Google Maps pour l'itinéraire exact et les avis clients.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="flex h-full min-h-[360px] flex-col overflow-hidden border border-border bg-card shadow-soft">
              <iframe
                title="Carte Google Maps - Restaurant Lemdina"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3196.0!2d10.2407141!3d36.835213!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12fd3541b20a0323%3A0xdb3ea63b9c2b9f95!2sLemdina!5e0!3m2!1sfr!2stn!4v1"
                className="h-full w-full min-h-[320px] flex-1 border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <a
                href="https://www.google.com/maps/place/Lemdina/@36.8352173,10.2381392,17z/data=!3m1!4b1!4m6!3m5!1s0x12fd3541b20a0323:0xdb3ea63b9c2b9f95!8m2!3d36.835213!4d10.2407141!16s%2Fg%2F11bzrdw6nc?entry=ttu"
                target="_blank"
                rel="noreferrer noopener"
                className="flex items-center justify-center gap-2 border-t border-border py-3 text-[0.72rem] tracking-[0.2em] text-terracotta uppercase transition-colors hover:bg-terracotta/5"
              >
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                Ouvrir dans Google Maps
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
