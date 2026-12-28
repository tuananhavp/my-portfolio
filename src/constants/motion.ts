/**
 * When a section's entrance animation plays. Keep `amount` small: a section taller than the screen never has a large
 * share of itself in view, so it would stay invisible (e.g. on a phone held sideways).
 */
export const revealViewport = { once: true, amount: 0.1 };
