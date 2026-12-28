import React, { useEffect, useState } from "react";
import { Accent_Colors, Accent_Storage_Key } from "@/constants/accent";

const AccentPicker = () => {
  const [accent, setAccent] = useState<string>();

  // Marks the colour in use (the script in <head> has already applied a saved one). Always set after mounting, never as
  // the initial state: that also corrects a swatch that was clicked before React was ready to handle it.
  useEffect(() => {
    setAccent(document.documentElement.style.getPropertyValue("--accent") || Accent_Colors[0].value);
  }, []);

  const pick = (value: string) => {
    setAccent(value);
    document.documentElement.style.setProperty("--accent", value);
    try {
      localStorage.setItem(Accent_Storage_Key, value);
    } catch {
      // Storage can be blocked (e.g. private browsing). The colour still applies to this visit.
    }
  };

  return (
    // Hidden in high-contrast mode, where the system replaces all colours and picking one would do nothing.
    <fieldset className="forced-colors:hidden flex min-w-0 flex-wrap items-center justify-between gap-x-4">
      <legend className="float-left text-sm text-muted">Pick a color</legend>
      <div className="flex flex-wrap sm:-mr-2.5">
        {Accent_Colors.map((color) => (
          <label key={color.value} className="group flex size-10 cursor-pointer items-center justify-center">
            <input
              type="radio"
              name="accent"
              value={color.value}
              checked={accent === color.value}
              onChange={() => pick(color.value)}
              className="sr-only"
            />
            <span className="sr-only">{color.name}</span>
            <span
              aria-hidden="true"
              style={{ backgroundColor: color.value }}
              className="size-5 rounded-full ring-offset-4 ring-offset-background transition duration-200 motion-safe:group-hover:scale-125 group-has-checked:ring-2 group-has-checked:ring-foreground group-has-focus-visible:outline-2 group-has-focus-visible:outline-offset-8 group-has-focus-visible:outline-foreground"
            />
          </label>
        ))}
      </div>
    </fieldset>
  );
};

export default AccentPicker;
