import React from "react";

export const ResidentServiceRequests: React.FC = () => {
  return (
    <div>
      <h1 style={{ marginTop: 0, marginBottom: 4, fontSize: 22 }}>תקלות וקריאות שירות</h1>
      <p style={{ marginTop: 0, marginBottom: 16, fontSize: 14, color: "#94a3b8" }}>
        פתיחת תקלה חדשה, מעקב אחרי סטטוס טיפול ותיעוד התכתבויות.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(0, 2fr) minmax(0, 1.5fr)",
          gap: 16
        }}
      >
        <section
          style={{
            padding: 16,
            borderRadius: 16,
            background: "rgba(15,23,42,0.9)",
            border: "1px solid rgba(59,130,246,0.7)",
            fontSize: 13
          }}
        >
          <h2 style={{ fontSize: 15, marginTop: 0, marginBottom: 8 }}>רשימת תקלות</h2>
          <p style={{ margin: 0, color: "#94a3b8" }}>
            כל התקלות שנפתחו בדירה, כולל סטטוס (פתוח, בטיפול, נסגר) ותאריך עדכון אחרון.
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
          <h2 style={{ fontSize: 15, marginTop: 0, marginBottom: 8 }}>פתיחת תקלה חדשה</h2>
          <p style={{ margin: 0, color: "#94a3b8" }}>
            טופס פתיחת תקלה עם סוג תקלה, תיאור ותיעוד תמונות יופיע כאן.
          </p>
        </section>
      </div>
    </div>
  );
};
