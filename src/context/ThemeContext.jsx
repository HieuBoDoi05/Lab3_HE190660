import { useState } from "react";
import { ThemeContext } from "./ThemeContextInstance";
import { THEMES } from "../constants/themes";

export function ThemeProvider({ children }) {
  const [mode, setMode] = useState("light");
  function toggleTheme() {
    setMode(prev => (prev === "light" ? "dark" : "light"));
  }
  return (
    <ThemeContext.Provider value={{ mode, toggleTheme, theme: THEMES[mode] }}>
      {children}
    </ThemeContext.Provider>
  );
}