"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function EditorialCursor() {
  const [label, setLabel] = useState<string | null>(null);
  const [active, setActive] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const x = useSpring(mouseX, { damping: 28, stiffness: 380, mass: 0.4 });
  const y = useSpring(mouseY, { damping: 28, stiffness: 380, mass: 0.4 });

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduced) return;

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX + 14);
      mouseY.set(e.clientY + 14);
      if (!active) setActive(true);

      const target = e.target as HTMLElement | null;
      const tagged = target?.closest("[data-cursor]") as HTMLElement | null;
      setLabel(tagged ? tagged.getAttribute("data-cursor") : null);
    };

    const onLeave = () => setActive(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [active, mouseX, mouseY]);

  if (!active || !label) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y }}
      className="no-print pointer-events-none fixed top-0 left-0 z-[90] rounded-sm bg-[#D92B1E] px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-[#F4F1EA]"
    >
      {label}
    </motion.div>
  );
}
