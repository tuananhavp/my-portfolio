import { RefObject, useEffect } from "react";

/**
 * Keyboard behaviour for a modal dialog: focus moves in when it opens and back to where it was when it closes,
 * Tab cycles inside it, and Escape closes it. `onClose` must be stable (e.g. from useCallback).
 */
export const useDialogFocus = (
  isOpen: boolean,
  onClose: () => void,
  dialogRef: RefObject<HTMLElement | null>,
  initialFocusRef: RefObject<HTMLElement | null>
) => {
  useEffect(() => {
    if (!isOpen) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    initialFocusRef.current?.focus({ preventScroll: true });

    return () => previouslyFocused?.focus({ preventScroll: true });
  }, [isOpen, initialFocusRef]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab" || !dialogRef.current) return;

      const focusable = dialogRef.current.querySelectorAll<HTMLElement>("a[href], button");
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      const isOutside = !dialogRef.current.contains(active);

      if (e.shiftKey && (active === first || isOutside)) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && (active === last || isOutside)) {
        e.preventDefault();
        first?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose, dialogRef]);
};
