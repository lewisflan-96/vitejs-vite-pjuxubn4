import React, { useMemo, useState } from "react";

type Piece = {
  id: number;
  title: string;
  genre: string;
  date: string;
  files: File[];
};

const INITIAL_PIECES: Piece[] = Array.from({ length: 10 }, (_, i) => ({
  id: i + 1,
  title: "",
  genre: "",
  date: "",
  files: [],
}));

const wtsStatements = [
  "Write for a range of purposes",
  "Use paragraphs to organise ideas",
  "In narratives, describe settings and characters",
  "In non-narrative writing, use simple devices to structure the writing and support the reader",
  "Use capital letters, full stops, question marks, commas for lists and apostrophes for contraction mostly correctly",
  "Spell correctly most words from the year 3 / year 4 spelling list, and some words from the year 5 / year 6 spelling list",
  "Write legibly",
];

const exsStatements = [
  "Write effectively for a range of purposes and audiences, selecting language that shows good awareness of the reader",
  "In narratives, describe settings, characters and atmosphere",
  "Integrate dialogue in narratives to convey character and advance the action",
  "Select vocabulary and grammatical structures that reflect what the writing requires, doing this mostly appropriately",
  "Use a range of devices to build cohesion within and across paragraphs",
  "Use verb tenses consistently and correctly throughout their writing",
  "Use the range of punctuation taught at key stage 2 mostly correctly",
  "Spell correctly most words from the year 5 / year 6 spelling list, and use a dictionary to check the spelling of uncommon or more ambitious vocabulary",
  "Maintain legibility in joined handwriting when writing at speed",
];

const gdsStatements = [
  "Write effectively for a range of purposes and audiences, selecting the appropriate form and drawing independently on what they have read as models for their own writing",
  "Distinguish between the language of speech and writing and choose the appropriate register",
  "Exercise an assured and conscious control over levels of formality, particularly through manipulating grammar and vocabulary to achieve this",
  "Use the range of punctuation taught at key stage 2 correctly and, when necessary, use such punctuation precisely to enhance meaning and avoid ambiguity",
];

const styles = {
  page: {
    minHeight: "100vh",
    background:
      "radial-gradient(circle at top, #f8fafc 0%, #f8fafc 35%, #eef2f7 100%)",
    padding: "24px",
    fontFamily:
      'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    color: "#0f172a",
  } as React.CSSProperties,
  container: {
    maxWidth: "1280px",
    margin: "0 auto",
  } as React.CSSProperties,
  card: {
    background: "rgba(255,255,255,0.92)",
    border: "1px solid rgba(226,232,240,0.9)",
    borderRadius: "24px",
    boxShadow: "0 18px 60px rgba(15,23,42,0.08)",
    padding: "24px",
  } as React.CSSProperties,
  smallCard: {
    background: "rgba(255,255,255,0.95)",
    border: "1px solid rgba(226,232,240,0.9)",
    borderRadius: "22px",
    boxShadow: "0 10px 30px rgba(15,23,42,0.05)",
    padding: "20px",
  } as React.CSSProperties,
  badge: {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    background: "#f1f5f9",
    color: "#334155",
    borderRadius: "999px",
    padding: "6px 12px",
    fontSize: "12px",
    fontWeight: 600,
  } as React.CSSProperties,
  h1: {
    fontSize: "42px",
    lineHeight: 1.05,
    margin: "0 0 12px",
    fontWeight: 700,
    letterSpacing: "-0.02em",
  } as React.CSSProperties,
  h2: {
    fontSize: "20px",
    margin: "0 0 10px",
    fontWeight: 700,
  } as React.CSSProperties,
  p: {
    color: "#475569",
    fontSize: "14px",
    lineHeight: 1.6,
    margin: 0,
  } as React.CSSProperties,
  button: {
    border: "none",
    background: "#0f172a",
    color: "white",
    padding: "12px 18px",
    borderRadius: "16px",
    cursor: "pointer",
    fontWeight: 600,
    fontSize: "14px",
  } as React.CSSProperties,
  buttonOutline: {
    border: "1px solid #cbd5e1",
    background: "white",
    color: "#0f172a",
    padding: "12px 18px",
    borderRadius: "16px",
    cursor: "pointer",
    fontWeight: 600,
    fontSize: "14px",
  } as React.CSSProperties,
  input: {
    width: "100%",
    padding: "12px 14px",
    border: "1px solid #cbd5e1",
    borderRadius: "14px",
    fontSize: "14px",
    boxSizing: "border-box",
    background: "white",
  } as React.CSSProperties,
  label: {
    display: "block",
    fontSize: "13px",
    fontWeight: 600,
    marginBottom: "6px",
    color: "#334155",
  } as React.CSSProperties,
  tab: {
    border: "1px solid #e2e8f0",
    background: "white",
    padding: "12px 18px",
    borderRadius: "16px",
    cursor: "pointer",
    fontWeight: 600,
  } as React.CSSProperties,
  tabActive: {
    border: "1px solid #0f172a",
    background: "#0f172a",
    color: "white",
    padding: "12px 18px",
    borderRadius: "16px",
    cursor: "pointer",
    fontWeight: 600,
  } as React.CSSProperties,
};

function TrackerTable({
  title,
  statements,
  hasRunAssessment,
}: {
  title: string;
  statements: string[];
  hasRunAssessment: boolean;
}) {
  return (
    <div style={{ ...styles.smallCard, overflow: "hidden" }}>
      <h2 style={styles.h2}>{title}</h2>
      <p style={{ ...styles.p, marginBottom: 16 }}>
        {hasRunAssessment
          ? "Assessment has been triggered. Evidence will populate here once the uploaded writing is analysed."
          : "Blank moderation tracker preview ready for teacher input."}
      </p>

      <div style={{ overflowX: "auto" }}>
        <table
          style={{
            width: "100%",
            minWidth: "1180px",
            borderCollapse: "collapse",
            fontSize: "13px",
          }}
        >
          <thead>
            <tr style={{ background: "#f8fafc" }}>
              <th style={thLeft}>TAF Statement</th>
              {Array.from({ length: 10 }, (_, i) => (
                <th key={i} style={thCenter}>
                  P{i + 1}
                </th>
              ))}
              <th style={thCenter}>Count</th>
              <th style={thCenter}>Secure</th>
              <th style={thLeft}>Best Evidence</th>
            </tr>
          </thead>
          <tbody>
            {statements.map((statement) => (
              <tr key={statement}>
                <td style={tdLeft}>{statement}</td>
                {Array.from({ length: 10 }, (_, i) => (
                  <td key={i} style={tdCenterMuted}>
                    —
                  </td>
                ))}
                <td style={tdCenterMuted}>0</td>
                <td style={tdCenterMuted}>—</td>
                <td style={tdLeftMuted}>
                  {hasRunAssessment
                    ? "Awaiting evidence mapping"
                    : "No evidence selected yet"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function PieceCard({
  piece,
  onChange,
  onFiles,
  onClearFiles,
}: {
  piece: Piece;
  onChange: (id: number, field: keyof Piece, value: string) => void;
  onFiles: (id: number, files: File[]) => void;
  onClearFiles: (id: number) => void;
}) {
  return (
    <div style={styles.smallCard}>
      <h2 style={{ ...styles.h2, fontSize: "16px", marginBottom: 4 }}>
        P{piece.id}
      </h2>
      <p style={{ ...styles.p, marginBottom: 16 }}>
        Upload one or more photos for this writing piece.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))",
          gap: 12,
          marginBottom: 16,
        }}
      >
        <div>
          <label style={styles.label}>Title</label>
          <input
            style={styles.input}
            value={piece.title}
            onChange={(e) => onChange(piece.id, "title", e.target.value)}
            placeholder="e.g. Biography"
          />
        </div>
        <div>
          <label style={styles.label}>Genre</label>
          <select
            style={styles.input}
            value={piece.genre}
            onChange={(e) => onChange(piece.id, "genre", e.target.value)}
          >
            <option value="">Choose genre</option>
            <option>Biography</option>
            <option>Diary</option>
            <option>Report</option>
            <option>Narrative</option>
            <option>Myth</option>
            <option>Instructions</option>
            <option>Letter</option>
            <option>Speech</option>
            <option>Explanation</option>
            <option>Other</option>
          </select>
        </div>
        <div>
          <label style={styles.label}>Date</label>
          <input
            style={styles.input}
            type="date"
            value={piece.date}
            onChange={(e) => onChange(piece.id, "date", e.target.value)}
          />
        </div>
      </div>

      <label
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          border: "1px dashed #cbd5e1",
          borderRadius: 18,
          background: "#f8fafc",
          padding: "16px",
          cursor: "pointer",
          fontSize: 14,
          marginBottom: 12,
        }}
      >
        <input
          type="file"
          accept="image/*"
          multiple
          style={{ display: "none" }}
          onChange={(e) => onFiles(piece.id, Array.from(e.target.files || []))}
        />
        {piece.files.length
          ? `${piece.files.length} photo(s) attached`
          : "Upload writing photos"}
      </label>

      {piece.files.length > 0 && (
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            gap: 12,
            alignItems: "center",
            background: "#f8fafc",
            borderRadius: 16,
            padding: "10px 12px",
            marginBottom: 12,
          }}
        >
          <span style={{ fontSize: 12, color: "#475569" }}>
            Photos accumulate under the same piece until cleared.
          </span>
          <button style={styles.buttonOutline} onClick={() => onClearFiles(piece.id)}>
            Clear photos
          </button>
        </div>
      )}

      {piece.files.length > 0 && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {piece.files.map((file, idx) => (
            <span key={`${file.name}-${idx}`} style={styles.badge}>
              {file.name}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

const thLeft: React.CSSProperties = {
  border: "1px solid #e2e8f0",
  padding: "10px",
  textAlign: "left",
  verticalAlign: "top",
};
const thCenter: React.CSSProperties = {
  border: "1px solid #e2e8f0",
  padding: "10px",
  textAlign: "center",
};
const tdLeft: React.CSSProperties = {
  border: "1px solid #e2e8f0",
  padding: "10px",
  textAlign: "left",
  verticalAlign: "top",
};
const tdLeftMuted: React.CSSProperties = {
  border: "1px solid #e2e8f0",
  padding: "10px",
  color: "#94a3b8",
  textAlign: "left",
};
const tdCenterMuted: React.CSSProperties = {
  border: "1px solid #e2e8f0",
  padding: "10px",
  color: "#94a3b8",
  textAlign: "center",
};

export default function App() {
  const [teacherName, setTeacherName] = useState("");
  const [learnerName, setLearnerName] = useState("");
  const [pieces, setPieces] = useState(INITIAL_PIECES);
  const [judgement, setJudgement] = useState("");
  const [summary, setSummary] = useState("");
  const [hasRunAssessment, setHasRunAssessment] = useState(false);
  const [activeTab, setActiveTab] = useState<"setup" | "upload" | "preview">(
    "setup"
  );

  const activePieces = useMemo(
    () => pieces.filter((p) => p.title || p.genre || p.files.length),
    [pieces]
  );

  const updatePiece = (id: number, field: keyof Piece, value: string) => {
    setPieces((prev) =>
      prev.map((p) => (p.id === id ? { ...p, [field]: value } : p))
    );
  };

  const updateFiles = (id: number, files: File[]) => {
    setPieces((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, files: [...p.files, ...files] } : p
      )
    );
  };

  const clearFiles = (id: number) => {
    setPieces((prev) =>
      prev.map((p) => (p.id === id ? { ...p, files: [] } : p))
    );
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.45fr 0.95fr",
            gap: 16,
            marginBottom: 24,
          }}
        >
          <div style={styles.card}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                gap: 16,
                alignItems: "flex-start",
                flexWrap: "wrap",
              }}
            >
              <div>
                <div style={{ ...styles.badge, marginBottom: 14 }}>
                  Year 6 Writing Moderation Tool
                </div>
                <h1 style={styles.h1}>TAF moderation pack generator</h1>
                <p style={{ ...styles.p, maxWidth: 720 }}>
                  A calm, high-end moderation workspace for Year 6 teachers.
                  Upload up to 10 pieces, hold evidence until you are ready,
                  then run assessment and export the approved workbook style.
                </p>
              </div>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                <button style={styles.buttonOutline}>Preview pack</button>
                <button style={styles.buttonOutline}>Export Excel</button>
              </div>
            </div>
          </div>

          <div style={styles.card}>
            <h2 style={styles.h2}>Template rules</h2>
            <p style={{ ...styles.p, marginBottom: 12 }}>
              Built around the approved moderation layout and official teacher
              assessment wording.
            </p>
            <div style={{ display: "grid", gap: 10, fontSize: 14 }}>
              <div>Judgement cells generate with green / red / grey fills.</div>
              <div>All judgement text stays black in the final workbook.</div>
              <div>Assessment waits until the teacher presses the button.</div>
              <div>Supports up to <strong>10 pieces</strong> per portfolio.</div>
              <div>
                Uses <strong>WTS / EXS / GDS</strong> statements aligned to
                government framework wording.
              </div>
            </div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: 10,
            flexWrap: "wrap",
            marginBottom: 20,
          }}
        >
          <button
            style={activeTab === "setup" ? styles.tabActive : styles.tab}
            onClick={() => setActiveTab("setup")}
          >
            Setup
          </button>
          <button
            style={activeTab === "upload" ? styles.tabActive : styles.tab}
            onClick={() => setActiveTab("upload")}
          >
            Upload pieces
          </button>
          <button
            style={activeTab === "preview" ? styles.tabActive : styles.tab}
            onClick={() => setActiveTab("preview")}
          >
            Preview output
          </button>
        </div>

        {activeTab === "setup" && (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: 16,
            }}
          >
            <div style={styles.smallCard}>
              <h2 style={styles.h2}>Portfolio details</h2>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                  gap: 14,
                  marginBottom: 14,
                }}
              >
                <div>
                  <label style={styles.label}>Teacher</label>
                  <input
                    style={styles.input}
                    value={teacherName}
                    onChange={(e) => setTeacherName(e.target.value)}
                    placeholder="Enter teacher name"
                  />
                </div>
                <div>
                  <label style={styles.label}>Learner</label>
                  <input
                    style={styles.input}
                    value={learnerName}
                    onChange={(e) => setLearnerName(e.target.value)}
                    placeholder="Enter pupil name"
                  />
                </div>
              </div>

              <div style={{ marginBottom: 14 }}>
                <label style={styles.label}>Overall judgement</label>
                <select
                  style={styles.input}
                  value={judgement}
                  onChange={(e) => setJudgement(e.target.value)}
                >
                  <option value="">Select overall judgement</option>
                  <option value="WTS">WTS</option>
                  <option value="EXS">EXS</option>
                  <option value="GDS">GDS</option>
                </select>
              </div>

              <div>
                <label style={styles.label}>Moderation summary</label>
                <textarea
                  style={{ ...styles.input, minHeight: 140, resize: "vertical" }}
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  placeholder="Add a moderation summary once the writing has been reviewed"
                />
              </div>
            </div>

            <div style={styles.smallCard}>
              <h2 style={styles.h2}>Overview preview</h2>
              <div
                style={{
                  border: "1px solid #e2e8f0",
                  borderRadius: 18,
                  padding: 14,
                  marginBottom: 14,
                }}
              >
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))",
                    gap: 10,
                    fontSize: 14,
                  }}
                >
                  <div><strong>Learner:</strong> {learnerName || "Not entered yet"}</div>
                  <div><strong>Teacher:</strong> {teacherName || "Not entered yet"}</div>
                  <div><strong>Judgement:</strong> {judgement || "Not selected yet"}</div>
                  <div><strong>Pieces loaded:</strong> {activePieces.length}</div>
                </div>
              </div>

              <div
                style={{
                  border: "1px solid #e2e8f0",
                  borderRadius: 18,
                  padding: 14,
                  marginBottom: 14,
                  color: "#334155",
                  fontSize: 14,
                  lineHeight: 1.6,
                }}
              >
                {summary || "No moderation summary added yet."}
              </div>

              <div style={{ display: "grid", gap: 8 }}>
                {activePieces.length ? (
                  activePieces.map((piece) => (
                    <div
                      key={piece.id}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        gap: 10,
                        alignItems: "center",
                        background: "#f8fafc",
                        borderRadius: 14,
                        padding: "10px 12px",
                        fontSize: 14,
                      }}
                    >
                      <span style={{ fontWeight: 600 }}>
                        P{piece.id} {piece.title || "Untitled piece"}
                      </span>
                      <span style={{ color: "#64748b", fontSize: 12 }}>
                        {piece.date || "No date"}
                      </span>
                    </div>
                  ))
                ) : (
                  <div style={{ color: "#64748b", fontSize: 14 }}>
                    No pieces added yet.
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === "upload" && (
          <div style={{ display: "grid", gap: 16 }}>
            <div style={styles.smallCard}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: 16,
                  alignItems: "center",
                  flexWrap: "wrap",
                }}
              >
                <div>
                  <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 4 }}>
                    Upload all evidence first
                  </div>
                  <div style={{ fontSize: 14, color: "#475569" }}>
                    Nothing is assessed automatically. The teacher decides when
                    the portfolio is ready.
                  </div>
                </div>
                <button
                  style={styles.button}
                  onClick={() => setHasRunAssessment(true)}
                >
                  Run assessment on uploaded pieces
                </button>
              </div>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
                gap: 16,
              }}
            >
              {pieces.map((piece) => (
                <PieceCard
                  key={piece.id}
                  piece={piece}
                  onChange={updatePiece}
                  onFiles={updateFiles}
                  onClearFiles={clearFiles}
                />
              ))}
            </div>
          </div>
        )}

        {activeTab === "preview" && (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "0.9fr 1.6fr",
              gap: 16,
            }}
          >
            <div style={styles.smallCard}>
              <h2 style={styles.h2}>Pack summary</h2>
              <p style={{ ...styles.p, marginBottom: 12 }}>
                This shows the final workbook structure before evidence is
                mapped in.
              </p>

              <div
                style={{
                  display: "grid",
                  gap: 10,
                  fontSize: 14,
                  color: "#334155",
                }}
              >
                <div style={{ background: "#f8fafc", padding: 12, borderRadius: 14 }}>
                  <strong>Learner:</strong> {learnerName || "Not entered yet"}
                </div>
                <div style={{ background: "#f8fafc", padding: 12, borderRadius: 14 }}>
                  <strong>Judgement:</strong> {judgement || "Not selected yet"}
                </div>
                <div style={{ background: "#f8fafc", padding: 12, borderRadius: 14 }}>
                  <strong>Sheets:</strong> Overview, WTS, EXS, GDS
                </div>
                <div style={{ background: "#f8fafc", padding: 12, borderRadius: 14 }}>
                  <strong>Evidence logic:</strong>{" "}
                  {hasRunAssessment
                    ? "Assessment requested by teacher"
                    : "Blank until analysis is triggered"}
                </div>
              </div>

              <div style={{ display: "grid", gap: 10, marginTop: 14 }}>
                <button
                  style={styles.button}
                  onClick={() => setHasRunAssessment(true)}
                >
                  Run assessment
                </button>
                <button style={styles.buttonOutline}>Create template</button>
              </div>
            </div>

            <div style={{ display: "grid", gap: 16 }}>
              <TrackerTable
                title="WTS tracker preview"
                statements={wtsStatements}
                hasRunAssessment={hasRunAssessment}
              />
              <TrackerTable
                title="EXS tracker preview"
                statements={exsStatements}
                hasRunAssessment={hasRunAssessment}
              />
              <TrackerTable
                title="GDS tracker preview"
                statements={gdsStatements}
                hasRunAssessment={hasRunAssessment}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}