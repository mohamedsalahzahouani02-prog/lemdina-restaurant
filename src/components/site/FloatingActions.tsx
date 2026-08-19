import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { Phone, UtensilsCrossed } from "lucide-react";
import { useState } from "react";
import { PHONE_TEL } from "@/data/lemdina";

export function FloatingActions() {
  const [show, setShow] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (v) => setShow(v > 600));

  return (
    <nav
      aria-label="Actions rapides"
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-border bg-background/95 backdrop-blur-xl sm:hidden"
    >
      <a
        href={PHONE_TEL}
        className="flex flex-col items-center gap-1 py-3 text-[0.62rem] tracking-[0.16em] uppercase active:bg-secondary"
      >
        <Phone className="h-4 w-4 text-terracotta" aria-hidden="true" />
        Appeler
      </a>
      <a
        href="#menu"
        className="flex flex-col items-center gap-1 border-l border-border py-3 text-[0.62rem] tracking-[0.16em] uppercase active:bg-secondary"
      >
        <UtensilsCrossed className="h-4 w-4 text-terracotta" aria-hidden="true" />
        Menu
      </a>
    </nav>
  );
}
