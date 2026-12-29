"use client";
import { MotionConfig } from "framer-motion";
import React from "react";

/** Drops movement (but keeps fades) for visitors who ask their system for reduced motion. */
const MotionProvider = ({ children }: Readonly<{ children: React.ReactNode }>) => (
  <MotionConfig reducedMotion="user">{children}</MotionConfig>
);

export default MotionProvider;
