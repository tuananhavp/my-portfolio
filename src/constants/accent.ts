export const Accent_Storage_Key = "accent";

/**
 * Colours visitors can pick. The first one must match `--accent` in globals.css. Keep them light: they are used as text
 * on the dark background and as a background for dark text.
 */
export const Accent_Colors = [
  { name: "Violet", value: "#b794ff" },
  { name: "Sky", value: "#6cc7ff" },
  { name: "Mint", value: "#5fe0b7" },
  { name: "Amber", value: "#ffc24b" },
  { name: "Coral", value: "#ff9a85" },
];

/** Runs in <head>, before anything is painted, so a returning visitor never sees the default colour flash by. */
export const Accent_Restore_Script = `try{var a=localStorage.getItem(${JSON.stringify(Accent_Storage_Key)});if(${JSON.stringify(
  Accent_Colors.map((color) => color.value)
)}.includes(a))document.documentElement.style.setProperty("--accent",a)}catch(e){}`;
