import { useState, } from "react";
import { useTheme } from "../hooks/useTheme";
import { MAJORS, primaryBtn } from "../constants";

export default function StudentForm({ students, dispatch, editingStudent, onCancelEdit }) {
  const { theme: t } = useTheme();

  const [name,  setName]  = useState("");
  const [age,   setAge]   = useState("");
  const [major, setMajor] = useState(MAJORS[0]);

  
  

  function generateId() {
    const max = students.reduce((acc, s) => {
      const n = parseInt(s.id.replace("STU-", ""), 10);
      return n > acc ? n : acc;
    }, 0);
    return "STU-" + String(max + 1).padStart(3, "0");
  }

  function handleAdd() {
    if (!name.trim() || !age) return;
    dispatch({ type: "ADD_STUDENT", payload: { id: generateId(), name: name.trim(), age: parseInt(age), major } });
    setName(""); setAge(""); setMajor(MAJORS[0]);
  }

  function handleSave() {
    if (!name.trim() || !age) return;
    dispatch({ type: "UPDATE_STUDENT", payload: { id: editingStudent.id, name: name.trim(), age: parseInt(age), major } });
    onCancelEdit();
    setName(""); setAge(""); setMajor(MAJORS[0]);
  }

  function handleCancel() {
    onCancelEdit();
    setName(""); setAge(""); setMajor(MAJORS[0]);
  }

  const inp = {
    width: "100%", padding: "8px 10px",
    border: `0.5px solid ${t.borderInput}`,
    borderRadius: 8, fontSize: 14,
    background: t.surfaceAlt, color: t.text,
    fontFamily: "inherit", outline: "none",
    transition: "border-color .15s",
  };

  const isEditing = !!editingStudent;

  return (
    <div style={{
      background: t.surface, border: `0.5px solid ${t.border}`,
      borderRadius: 12, padding: "1.25rem",
    }}>
      {/* Card label */}
      <p style={{ fontSize: 11, fontWeight: 500, color: t.thColor, textTransform: "uppercase", letterSpacing: ".06em", marginBottom: "1rem" }}>
        {isEditing ? "Chỉnh sửa học sinh" : "Thêm học sinh"}
      </p>

      {/* Editing banner */}
      {isEditing && (
        <div style={{
          background: "#EEEDFE", border: "0.5px solid #AFA9EC",
          borderRadius: 8, padding: "7px 12px", marginBottom: 12,
          fontSize: 13, color: "#3C3489",
          display: "flex", alignItems: "center", gap: 6,
        }}>
          ✏️ Đang chỉnh sửa &nbsp;<strong>{editingStudent.id}</strong>
        </div>
      )}

      {/* Name */}
      <div style={{ marginBottom: 10 }}>
        <label style={{ fontSize: 13, color: t.textMuted, display: "block", marginBottom: 4 }}>Họ và tên</label>
        <input style={inp} placeholder="Nhập họ tên..." value={name} onChange={e => setName(e.target.value)} />
      </div>

      {/* Age */}
      <div style={{ marginBottom: 10 }}>
        <label style={{ fontSize: 13, color: t.textMuted, display: "block", marginBottom: 4 }}>Tuổi</label>
        <input style={inp} type="number" placeholder="Nhập tuổi..." min={1} max={99} value={age} onChange={e => setAge(e.target.value)} />
      </div>

      {/* Major */}
      <div style={{ marginBottom: 16 }}>
        <label style={{ fontSize: 13, color: t.textMuted, display: "block", marginBottom: 4 }}>Chuyên ngành</label>
        <select style={inp} value={major} onChange={e => setMajor(e.target.value)}>
          {MAJORS.map(m => <option key={m} value={m}>{m}</option>)}
        </select>
      </div>

      {/* Actions */}
      {isEditing ? (
        <div style={{ display: "flex", gap: 8 }}>
          <button onClick={handleSave} style={primaryBtn}>💾 Lưu</button>
          <button onClick={handleCancel} style={{
            ...primaryBtn, flex: "0 0 auto", width: "auto", padding: "9px 18px",
            background: t.surfaceAlt, color: t.text,
            border: `0.5px solid ${t.borderInput}`,
          }}>✕ Hủy</button>
        </div>
      ) : (
        <button onClick={handleAdd} style={primaryBtn}>＋ Thêm học sinh</button>
      )}
    </div>
  );
}
