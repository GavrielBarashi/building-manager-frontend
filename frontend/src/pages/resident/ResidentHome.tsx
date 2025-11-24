import React from "react";

export const ResidentHome: React.FC = () => {
  return (
    <div>
      <h1 style={{ marginTop: 0, marginBottom: 4, fontSize: 22 }}>מסך בית דייר</h1>
      <p style={{ marginTop: 0, marginBottom: 16, fontSize: 14, color: "#94a3b8" }}>
        מבט מהיר על מצב התשלומים, התקלות וההודעות האחרונות בבניין.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
          gap: 16
        }}
      >
        <div
          style={{
            padding: 16,
            borderRadius: 16,
            background: "rgba(15,23,42,0.9)",
            border: "1px solid rgba(34,197,94,0.7)",
            fontSize: 13
          }}
        >
          <div style={{ color: "#bbf7d0", marginBottom: 4 }}>תשלומים</div>
          <div>סטטוס תשלום לחודש הנוכחי יוצג כאן.</div>
        </div>
        <div
          style={{
            padding: 16,
            borderRadius: 16,
            background: "rgba(15,23,42,0.9)",
            border: "1px solid rgba(59,130,246,0.7)",
            fontSize: 13
          }}
        >
          <div style={{ color: "#bfdbfe", marginBottom: 4 }}>תקלות</div>
          <div>תקלות פתוחות בדירה ובבניין יוצגו כאן.</div>
        </div>
        <div
          style={{
            padding: 16,
            borderRadius: 16,
            background: "rgba(15,23,42,0.9)",
            border: "1px solid rgba(148,163,184,0.7)",
            fontSize: 13
          }}
        >
          <div style={{ color: "#e5e7eb", marginBottom: 4 }}>הודעות</div>
          <div>הודעות אחרונות מהוועד יוצגו כאן.</div>
        </div>
      </div>
    </div>
  );
};
