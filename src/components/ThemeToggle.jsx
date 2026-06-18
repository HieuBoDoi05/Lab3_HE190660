import { useTheme } from "../hooks/useTheme";

export default function ThemeToggle() {
  const { mode, toggleTheme, theme: t } = useTheme();
  return (
    <button
      onClick={toggleTheme}
      aria-label={`Switch to ${mode === "light" ? "dark" : "light"} mode`}
      style={{
        display: "flex", alignItems: "center", gap: 6,
        padding: "7px 16px", borderRadius: 20,
        border: `0.5px solid ${t.borderInput}`,
        background: t.toggleBg, color: t.toggleText,
        cursor: "pointer", fontSize: 13, fontFamily: "inherit",
        fontWeight: 500, transition: "background .15s",
      }}
    >
      <span style={{ fontSize: 15 }}>{mode === "light" ? "🌙" : "☀️"}</span>
      {mode === "light" ? "Dark mode" : "Light mode"}
    </button>
  );
}
