import { createFileRoute } from "@tanstack/react-router";

import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { Intro } from "@/components/site/Intro";
import { Experience } from "@/components/site/Experience";
import { SpecialMenu } from "@/components/site/SpecialMenu";
import { MenuSection } from "@/components/site/MenuSection";
import { Stats } from "@/components/site/Stats";
import { Testimonials } from "@/components/site/Testimonials";
import { Gallery } from "@/components/site/Gallery";

import { OpeningHours } from "@/components/site/OpeningHours";

import { Location } from "@/components/site/Location";
import { Footer } from "@/components/site/Footer";
import { FloatingActions } from "@/components/site/FloatingActions";

const TITLE = "Lemdina — Restaurant Tunisien | Cuisine Traditionnelle & Café";
const DESCRIPTION =
  "Découvrez Lemdina, restaurant tunisien proposant une cuisine locale authentique, couscous, plats traditionnels, cafés, desserts et un cadre calme et chaleureux. Réservez votre table.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "restaurant.restaurant" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Restaurant",
          name: "Lemdina",
          telephone: "+21655113333",
          servesCuisine: "Tunisienne",
          priceRange: "75 DT",
          menu: "/#menu",
          sameAs: ["https://www.facebook.com/lemdina.lac/"],
          openingHours: [
            "Mo 08:00-22:00",
            "Tu 08:00-22:00",
            "We 08:00-22:00",
            "Th 08:00-22:00",
            "Fr 08:00-23:00",
            "Sa 08:00-22:00",
          ],
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Intro />
        <Experience />
        <SpecialMenu />
        <MenuSection />
        <Stats />
        <Testimonials />
        <Gallery />
        <OpeningHours />
        <Location />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
