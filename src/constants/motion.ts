import { Variants } from "motion/react";

/** Entrance used by every section below the hero. */
export const reveal: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

/**
 * Plays the entrance once, when the section's top edge is 80px into the screen. Do not use `amount` (a share of the
 * section's height): a section taller than the screen may never reach it and would stay invisible.
 */
export const revealViewport = { once: true, margin: "0px 0px -80px 0px" };
