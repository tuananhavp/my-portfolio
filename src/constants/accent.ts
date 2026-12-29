import { Text } from "@/constants/locale";

export const Accent_Storage_Key = "accent";

/**
 * Colours visitors can pick. The first one must match `--accent` in globals.css. Keep them light: they are used as text
 * on the dark background and as a background for dark text.
 */
export const Accent_Colors: { name: Text; value: string }[] = [
  { name: { en: "Violet", vi: "Tím" }, value: "#b794ff" },
  { name: { en: "Sky", vi: "Xanh da trời" }, value: "#6cc7ff" },
  { name: { en: "Mint", vi: "Xanh bạc hà" }, value: "#5fe0b7" },
  { name: { en: "Amber", vi: "Vàng hổ phách" }, value: "#ffc24b" },
  { name: { en: "Coral", vi: "Cam san hô" }, value: "#ff9a85" },
];

/** The colour picked on an earlier visit, if there is one. */
export const savedAccent = () => {
  try {
    const saved = localStorage.getItem(Accent_Storage_Key);
    return Accent_Colors.find((color) => color.value === saved)?.value;
  } catch {
    // Storage can be blocked.
    return undefined;
  }
};

/** Runs in <head>, before anything is painted, so a returning visitor never sees the default colour flash by. */
export const Accent_Restore_Script = `try{var a=localStorage.getItem(${JSON.stringify(Accent_Storage_Key)});if(${JSON.stringify(
  Accent_Colors.map((color) => color.value)
)}.includes(a))document.documentElement.style.setProperty("--accent",a)}catch(e){}`;
