import { useState, useMemo } from "react";
import { useTheme } from "../hooks/useTheme";
import { MAJORS } from "../constants";
import MajorPill from "./MajorPill";

export default function StudentTable({ students, dispatch, onEditRequest }) {
  const { theme: t } = useTheme();

  const [search,      setSearch]      = useState("");
  const [majorFilter, setMajorFilter] = useState("All Majors");

  const filtered = useMemo(() => {
    let list = students;
    const q = search.trim().toLowerCase();
    if (q) list = list.filter(s => s.name.toLowerCase().includes(q));
    if (majorFilter !== "All Majors") list = list.filter(s => s.major === majorFilter);
    return list;
  }, [students, search, majorFilter]);

  const thStyle = {
    padding: "8px 10px", fontSize: 11, fontWeight: 500,
    color: t.thColor, textTransform: "uppercase", letterSpacing: ".04em",
    borderBottom: `0.5px solid ${t.divider}`, textAlign: "left",
  };
  const tdStyle = {
    padding: "10px 10px", fontSize: 13,
    borderBottom: `0.5px solid ${t.divider}`, verticalAlign: "middle",
  };

  return (
    <div style={{ background: t.surface, border: `0.5px solid ${t.border}`, borderRadius: 12, padding: "1.25rem" }}>

      {/* Toolbar */}
      <div style={{ display: "flex", gap: 10, marginBottom: "1rem", flexWrap: "wrap", alignItems: "center" }}>
        {/* Search */}
        <div style={{ flex: 1, minWidth: 150, position: "relative" }}>
          <span style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", pointerEvents: "none", color: t.textFaint }}>🔍</span>
          <input
            style={{ width: "100%", padding: "8px 10px 8px 32px", border: `0.5px solid ${t.borderInput}`, borderRadius: 8, fontSize: 13, background: t.surfaceAlt, color: t.text, fontFamily: "inherit", outline: "none" }}
            placeholder="Tìm theo tên..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        {/* Major filter */}
        <div style={{ position: "relative" }}>
          <select
            style={{ padding: "8px 28px 8px 12px", border: `0.5px solid ${t.borderInput}`, borderRadius: 8, fontSize: 13, background: t.surfaceAlt, color: t.text, fontFamily: "inherit", appearance: "none", cursor: "pointer", minWidth: 200 }}
            value={majorFilter}
            onChange={e => setMajorFilter(e.target.value)}
          >
            <option value="All Majors">All Majors ▾</option>
            {MAJORS.map(m => <option key={m} value={m}>{m}</option>)}
          </select>
        </div>

        {/* Count badge */}
        <span style={{ fontSize: 12, color: t.badgeText, background: t.badgeBg, border: `0.5px solid ${t.border}`, borderRadius: 20, padding: "5px 13px", whiteSpace: "nowrap" }}>
          👥 {filtered.length} học sinh
        </span>
      </div>

      {/* Table */}
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", tableLayout: "fixed" }}>
          <thead>
            <tr>
              <th style={{ ...thStyle, width: 90 }}>ID</th>
              <th style={thStyle}>Họ tên</th>
              <th style={{ ...thStyle, width: 60 }}>Tuổi</th>
              <th style={thStyle}>Chuyên ngành</th>
              <th style={{ ...thStyle, width: 130 }}>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={5} style={{ textAlign: "center", padding: "2.5rem", color: t.emptyText, fontSize: 14 }}>
                  Không tìm thấy học sinh nào
                </td>
              </tr>
            ) : filtered.map(s => (
              <tr key={s.id}>
                <td style={{ ...tdStyle, fontFamily: "monospace", fontSize: 11, color: t.idColor }}>{s.id}</td>
                <td style={{ ...tdStyle, fontWeight: 500 }}>{s.name}</td>
                <td style={tdStyle}>{s.age}</td>
                <td style={tdStyle}><MajorPill major={s.major} /></td>
                <td style={{ ...tdStyle, display: "flex", gap: 6 }}>
                  <button
                    onClick={() => onEditRequest(s)}
                    style={{ padding: "4px 10px", fontSize: 12, borderRadius: 6, border: "0.5px solid #C0DD97", background: "#EAF3DE", color: "#27500A", cursor: "pointer", fontFamily: "inherit" }}
                  >✏️ Sửa</button>
                  <button
                    onClick={() => dispatch({ type: "DELETE_STUDENT", id: s.id })}
                    style={{ padding: "4px 10px", fontSize: 12, borderRadius: 6, border: "0.5px solid #F09595", background: "#FCEBEB", color: "#791F1F", cursor: "pointer", fontFamily: "inherit" }}
                  >🗑 Xóa</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
