"use client";

import { useEffect, useState } from "react";

type Theme = "auto" | "light" | "dark";
const NEXT: Record<Theme, Theme> = { dark: "light", light: "auto", auto: "dark" };
const LABEL: Record<Theme, string> = { auto: "◐ Auto", light: "☀ Light", dark: "☾ Dark" };

/** Dark (default) / Light / Auto (follows the computer's setting). Saved per browser. */
export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("dark");
  useEffect(() => {
    const t = localStorage.getItem("theme");
    if (t === "light" || t === "auto") setTheme(t);
  }, []);
  const change = () => {
    const t = NEXT[theme];
    setTheme(t);
    localStorage.setItem("theme", t);
    if (t === "auto") delete document.documentElement.dataset.theme;
    else document.documentElement.dataset.theme = t;
  };
  return (
    <button className="btn" onClick={change} title="Colour theme: Dark (default), Light, or Auto (follows your computer). Click to switch.">
      {LABEL[theme]}
    </button>
  );
}
