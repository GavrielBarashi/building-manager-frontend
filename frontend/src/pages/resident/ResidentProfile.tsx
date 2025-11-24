import React from "react";

export const ResidentProfile: React.FC = () => {
  return (
    <div>
      <h1 style={{ marginTop: 0, marginBottom: 4, fontSize: 22 }}>פרופיל דייר</h1>
      <p style={{ marginTop: 0, marginBottom: 16, fontSize: 14, color: "#94a3b8" }}>
        ניהול הפרטים האישיים שלך, פרטי יצירת קשר והעדפות התראות.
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
            border: "1px solid rgba(148,163,184,0.7)",
            fontSize: 13
          }}
        >
          <h2 style={{ fontSize: 15, marginTop: 0, marginBottom: 8 }}>פרטים אישיים</h2>
          <p style={{ margin: 0, color: "#94a3b8" }}>
            שם מלא, טלפון, אימייל וכתובת הדירה שיופיעו גם על גבי המסמכים.
          </p>
        </section>

        <section
          style={{
            padding: 16,
            borderRadius: 16,
            background: "rgba(15,23,42,0.9)",
            border: "1px solid rgba(34,197,94,0.7)",
            fontSize: 13
          }}
        >
          <h2 style={{ fontSize: 15, marginTop: 0, marginBottom: 8 }}>העדפות התראות</h2>
          <p style={{ margin: 0, color: "#94a3b8" }}>
            בחירת סוגי התראות (תשלומים, תקלות, הודעות) ואופן קבלת ההתראה.
          </p>
        </section>
      </div>
    </div>
  );
};
