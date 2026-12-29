"use client";
import React, { useEffect, useState } from "react";
import { FaCheck, FaRegCopy } from "react-icons/fa";
import { buttonClasses } from "@/components/ButtonLink";
import { useText } from "@/components/layout/LocaleProvider";
import { Email } from "@/constants";
import { Page_Text } from "@/constants/text";

const labels = { idle: Page_Text.copyEmail, copied: Page_Text.copied, failed: Page_Text.copyFailed };

const CopyEmailButton = () => {
  const t = useText();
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
      {/* The minimum width keeps the button from resizing when its label changes, in either language. */}
      <button type="button" onClick={copy} className={`${buttonClasses("secondary")} min-w-[min(100%,12.5rem)] cursor-pointer justify-center`}>
        {status === "copied" ? <FaCheck aria-hidden="true" /> : <FaRegCopy aria-hidden="true" />}
        {t(labels[status])}
      </button>
      <span role="status" className="sr-only">
        {status === "copied" && t(Page_Text.copiedStatus)}
        {status === "failed" && t(Page_Text.copyFailedStatus)}
      </span>
    </>
  );
};

export default CopyEmailButton;
