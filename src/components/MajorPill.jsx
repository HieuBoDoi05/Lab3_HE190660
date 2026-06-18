import { MAJOR_STYLE } from "../constants";

export default function MajorPill({ major }) {
  const s = MAJOR_STYLE[major] || { bg: "#F1EFE8", color: "#444441" };
  return (
    <span style={{
      background: s.bg, color: s.color,
      padding: "2px 9px", borderRadius: 20,
      fontSize: 11, fontWeight: 500, whiteSpace: "nowrap",
    }}>
      {major}
    </span>
  );
}
