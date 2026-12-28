"use client";
import React, { useEffect, useState } from "react";
import { FaCheck, FaRegCopy } from "react-icons/fa";
import { buttonClasses } from "@/components/ButtonLink";
import { Email } from "@/constants";

const labels = { idle: "Copy email", copied: "Copied", failed: "Copy failed" };

const CopyEmailButton = () => {
  const [status, setStatus] = useState<keyof typeof labels>("idle");

  useEffect(() => {
    if (status === "idle") return;
    const timer = setTimeout(() => setStatus("idle"), 2000);
    return () => clearTimeout(timer);
  }, [status]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(Email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <>
      {/* The minimum width keeps the button from resizing when its label changes. */}
      <button type="button" onClick={copy} className={`${buttonClasses("secondary")} min-w-42 cursor-pointer justify-center`}>
        {status === "copied" ? <FaCheck aria-hidden="true" /> : <FaRegCopy aria-hidden="true" />}
        {labels[status]}
      </button>
      <span role="status" className="sr-only">
        {status === "copied" && "Email address copied"}
        {status === "failed" && "Could not copy the email address"}
      </span>
    </>
  );
};

export default CopyEmailButton;
