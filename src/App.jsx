import { useState } from "react";
import { useTheme } from "./hooks/useTheme";
import { useStudentReducer } from "./hooks/useStudentReducer";
import ThemeToggle from "./components/ThemeToggle";
import StudentForm from "./components/StudentForm";
import StudentTable from "./components/StudentTable";

export default function App() {
  const { theme: t } = useTheme();
  const [students, dispatch] = useStudentReducer();
  const [editingStudent, setEditingStudent] = useState(null);

  return (
    <div style={{
      minHeight: "100vh",
      background: t.bg,
      color: t.text,
      padding: "1.5rem",
      fontFamily: "system-ui, -apple-system, sans-serif",
      transition: "background .2s, color .2s",
    }}>
      {/* Header */}
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        marginBottom: "1.5rem", paddingBottom: "1rem",
        borderBottom: `0.5px solid ${t.headerBorder}`,
      }}>
        <div style={{ fontSize: 18, fontWeight: 500, display: "flex", alignItems: "center", gap: 8 }}>
          🎓 Quản lý học sinh
        </div>
        <ThemeToggle />
      </div>

      {/* Main layout */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "1rem", alignItems: "start" }}>
        <StudentForm
          key={editingStudent?.id ?? "new"}
          students={students}
          dispatch={dispatch}
          editingStudent={editingStudent}
          onCancelEdit={() => setEditingStudent(null)}
        />
        <StudentTable
          students={students}
          dispatch={dispatch}
          onEditRequest={setEditingStudent}
        />
      </div>
    </div>
  );
}
