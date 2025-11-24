import React from "react";

export const ManagerSettings: React.FC = () => {
  return (
    <div>
      <h1 style={{ marginTop: 0, marginBottom: 4, fontSize: 22 }}>הגדרות בניין</h1>
      <p style={{ marginTop: 0, marginBottom: 16, fontSize: 14, color: "#94a3b8" }}>
        הגדרת פרטי הבניין, פרטי חיוב ופרטי קשר שיופיעו במסמכים.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
          gap: 16
        }}
      >
        <section
          style={{
            padding: 16,
            borderRadius: 16,
            background: "rgba(15,23,42,0.9)",
            border: "1px solid rgba(30,64,175,0.7)"
          }}
        >
          <h2 style={{ fontSize: 16, marginTop: 0, marginBottom: 8 }}>פרטי בניין</h2>
          <p style={{ margin: 0, fontSize: 13, color: "#94a3b8" }}>
            שם הבניין, כתובת, מספר דירות, אזור זמן ומטבע.
          </p>
        </section>

        <section
          style={{
            padding: 16,
            borderRadius: 16,
            background: "rgba(15,23,42,0.9)",
            border: "1px solid rgba(45,212,191,0.7)"
          }}
        >
          <h2 style={{ fontSize: 16, marginTop: 0, marginBottom: 8 }}>פרטי תשלום</h2>
          <p style={{ margin: 0, fontSize: 13, color: "#94a3b8" }}>
            פרטי חשבון בנק, הוראות קבע ופרטי קשר לפניות בנושאי גבייה.
          </p>
        </section>

        <section
          style={{
            padding: 16,
            borderRadius: 16,
            background: "rgba(15,23,42,0.9)",
            border: "1px solid rgba(148,163,184,0.7)"
          }}
        >
          <h2 style={{ fontSize: 16, marginTop: 0, marginBottom: 8 }}>מותג ולוגו</h2>
          <p style={{ margin: 0, fontSize: 13, color: "#94a3b8" }}>
            העלאת לוגו שיופיע בראש המסמכים ובאזור המערכת.
          </p>
        </section>

        <section
          style={{
            padding: 16,
            borderRadius: 16,
            background: "rgba(15,23,42,0.9)",
            border: "1px solid rgba(59,130,246,0.7)"
          }}
        >
          <h2 style={{ fontSize: 16, marginTop: 0, marginBottom: 8 }}>העדפות התראות</h2>
          <p style={{ margin: 0, fontSize: 13, color: "#94a3b8" }}>
            הגדרת תזכורות בדוא"ל / SMS על תשלומים, תקלות והודעות.
          </p>
        </section>
      </div>
    </div>
  );
};
