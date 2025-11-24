import React from "react";

export const ResidentMessages: React.FC = () => {
  return (
    <div>
      <h1 style={{ marginTop: 0, marginBottom: 4, fontSize: 22 }}>הודעות מהוועד</h1>
      <p style={{ marginTop: 0, marginBottom: 16, fontSize: 14, color: "#94a3b8" }}>
        כל ההודעות שהוועד שולח לדיירים – עדכונים, הודעות על עבודות, תזכורות תשלום ועוד.
      </p>

      <div
        style={{
          borderRadius: 16,
          padding: 16,
          background: "rgba(15,23,42,0.9)",
          border: "1px solid rgba(30,64,175,0.7)",
          fontSize: 13
        }}
      >
        <p style={{ margin: 0 }}>
          רשימת הודעות לפי תאריך, כותרת ותוכן תוצג כאן, עם סימון הודעות שלא נקראו.
        </p>
      </div>
    </div>
  );
};
