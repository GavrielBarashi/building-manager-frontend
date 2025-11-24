import React from "react";

export const ResidentPayments: React.FC = () => {
  return (
    <div>
      <h1 style={{ marginTop: 0, marginBottom: 4, fontSize: 22 }}>תשלומים והיסטוריית קבלות</h1>
      <p style={{ marginTop: 0, marginBottom: 16, fontSize: 14, color: "#94a3b8" }}>
        כאן הדייר רואה את מצב התשלומים, חובות פתוחים וקבלות שהופקו.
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
          רשימת חודשים, סטטוס תשלום, סכום ששולם וקישור לקובץ PDF של הקבלה יוצגו כאן.
        </p>
      </div>
    </div>
  );
};
