import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useAnimationControls, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { useText } from "@/components/layout/LocaleProvider";
import { Avatar_Lines, Owner_Name } from "@/constants";
import { Page_Text } from "@/constants/text";

const spring = { stiffness: 150, damping: 18 };
const range = [-0.5, 0.5];

/** The 3D avatar. It tilts towards the mouse, and each click makes it hop and say its next line. */
const AvatarCard = () => {
  const t = useText();
  // 0 = silent, otherwise the number of the line being said.
  const [step, setStep] = useState(0);
  const line = step > 0 ? Avatar_Lines[step - 1] : undefined;
  const isLastLine = step === Avatar_Lines.length;

  // On small screens the avatar's face can be in view while the bubble is still below the fold.
  const bubbleRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // Keep the braces: newer browsers return a promise here, which React would take for a cleanup function and crash.
    bubbleRef.current?.scrollIntoView({ block: "nearest" });
  }, [step]);

  const reduceMotion = useReducedMotion();
  const hop = useAnimationControls();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const tiltX = useSpring(mouseX, spring);
  const tiltY = useSpring(mouseY, spring);
  const rotateY = useTransform(tiltX, range, [-10, 10]);
  const rotateX = useTransform(tiltY, range, [8, -8]);
  const shiftX = useTransform(tiltX, range, [-12, 12]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || reduceMotion) return;
    const box = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - box.left) / box.width - 0.5);
    mouseY.set((e.clientY - box.top) / box.height - 0.5);
  };

  const resetTilt = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "Escape" || !line) return;
    setStep(0);
    // Focus may be on the bubble's link, which is about to disappear.
    e.currentTarget.querySelector("button")?.focus({ preventScroll: true });
  };

  const sayNext = () => {
    setStep(isLastLine ? 0 : step + 1);
    // `null` starts from wherever the avatar is, so clicking again mid-hop does not make it jump.
    hop.start({ y: [null, -16, 0], transition: { duration: 0.35, ease: "easeOut" } });
  };

  return (
    // This outer box stays still and tracks the pointer, so the tilt cannot move the card away from under the mouse.
    <div
      className="h-[26rem] sm:h-[32.5rem]"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      onKeyDown={handleKeyDown}
    >
      <motion.div style={{ rotateX, rotateY, transformPerspective: 900 }} className="relative h-full">
        {/* The head rises above the panel; this box crops the avatar at the panel's bottom edge. */}
        <div className="absolute inset-0 overflow-hidden rounded-b-[2.5rem]">
          <div className="absolute inset-x-0 bottom-0 top-14 rounded-[2.5rem] bg-accent transition-colors duration-300 sm:top-20" />
          <motion.div animate={hop} style={{ x: shiftX }} className="absolute inset-0">
            <Image
              src="/avatar.png"
              alt={`${t(Page_Text.avatarAlt)} ${Owner_Name}`}
              width={750}
              height={1250}
              priority
              sizes="(min-width: 640px) 600px, 480px"
              className="absolute left-1/2 top-[-3.25rem] w-[30rem] max-w-none -translate-x-1/2 sm:top-[-4rem] sm:w-[37.5rem]"
            />
          </motion.div>
        </div>

        <button type="button" onClick={sayNext} className="group absolute inset-0 cursor-pointer outline-none">
          <span
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 top-14 rounded-[2.5rem] outline-offset-4 outline-accent group-focus-visible:outline-2 sm:top-20"
          />
          {line ? (
            <span className="sr-only">{t(isLastLine ? Page_Text.closeChat : Page_Text.nextMessage)}</span>
          ) : (
            <span className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full bg-background px-5 py-2.5 font-semibold transition duration-200 group-hover:text-accent">
              {t(Page_Text.sayHi)}
            </span>
          )}
        </button>

        {/* Clicks fall through to the button behind it, except on the link. */}
        <div role="status" className="pointer-events-none absolute inset-x-4 bottom-4">
          {line && (
            <motion.div
              key={step}
              ref={bubbleRef}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="flex min-h-32 scroll-mb-4 flex-col justify-between gap-3 rounded-3xl bg-background p-5"
            >
              <p className="leading-relaxed">{t(line.text)}</p>
              <div className="flex items-center justify-between text-sm font-semibold">
                {line.link && (
                  // The pseudo-element enlarges the tap area: a near miss would hit the button behind and close the chat.
                  <a
                    href={line.link.href}
                    className="pointer-events-auto relative text-accent underline underline-offset-4 after:absolute after:-inset-3"
                  >
                    {t(line.link.label)}
                  </a>
                )}
                {/* Shows what a click does; the button above already says it to screen readers. */}
                <span aria-hidden="true" className="ml-auto text-muted">
                  {t(isLastLine ? Page_Text.close : Page_Text.next)}
                </span>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default AvatarCard;
