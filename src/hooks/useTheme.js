import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContextInstance";

export function useTheme() {
  return useContext(ThemeContext);
}