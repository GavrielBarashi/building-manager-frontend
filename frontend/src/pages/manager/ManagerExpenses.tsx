import React, { useEffect, useState } from "react";
import { api } from "../../api/client";

export const ManagerExpenses: React.FC = () => {
  const [rows, setRows] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    api<any[]>("/expenses")
      .then((res) => {
        setRows(res);
        setLoading(false);
      })
      .catch((e) => {
        console.error(e);
        setLoading(false);
      });
  }, []);

  return (
    <div>
      <h1 style={{ marginTop: 0, marginBottom: 4, fontSize: 22 }}>הוצאות בניין</h1>
      <p style={{ marginTop: 0, marginBottom: 12, fontSize: 14, color: "#94a3b8" }}>
        ריכוז כל ההוצאות לפי ספק, קטגוריה ותאריך.
      </p>

      {loading && <div style={{ fontSize: 14, color: "#94a3b8" }}>טוען הוצאות...</div>}

      {!loading && rows.length === 0 && (
        <div style={{ fontSize: 14, color: "#94a3b8" }}>אין הוצאות להצגה כרגע.</div>
      )}

      {!loading && rows.length > 0 && (
        <div
          style={{
            borderRadius: 16,
            overflow: "hidden",
            border: "1px solid rgba(30,41,59,0.9)",
            background: "rgba(15,23,42,0.9)"
          }}
        >
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              fontSize: 13
            }}
          >
            <thead>
              <tr>
                <th
                  style={{
                    textAlign: "right",
                    padding: "8px 6px",
                    borderBottom: "1px solid rgba(51,65,85,0.9)",
                    color: "#cbd5f5"
                  }}
                >
                  תאריך
                </th>
                <th
                  style={{
                    textAlign: "right",
                    padding: "8px 6px",
                    borderBottom: "1px solid rgba(51,65,85,0.9)",
                    color: "#cbd5f5"
                  }}
                >
                  ספק
                </th>
                <th
                  style={{
                    textAlign: "right",
                    padding: "8px 6px",
                    borderBottom: "1px solid rgba(51,65,85,0.9)",
                    color: "#cbd5f5"
                  }}
                >
                  קטגוריה
                </th>
                <th
                  style={{
                    textAlign: "right",
                    padding: "8px 6px",
                    borderBottom: "1px solid rgba(51,65,85,0.9)",
                    color: "#cbd5f5"
                  }}
                >
                  סכום (₪)
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((e) => (
                <tr key={e.id} style={{ background: "rgba(15,23,42,0.9)" }}>
                  <td
                    style={{
                      textAlign: "right",
                      padding: "8px 6px",
                      borderBottom: "1px solid rgba(15,23,42,1)"
                    }}
                  >
                    {e.date}
                  </td>
                  <td
                    style={{
                      textAlign: "right",
                      padding: "8px 6px",
                      borderBottom: "1px solid rgba(15,23,42,1)"
                    }}
                  >
                    {e.supplierName}
                  </td>
                  <td
                    style={{
                      textAlign: "right",
                      padding: "8px 6px",
                      borderBottom: "1px solid rgba(15,23,42,1)"
                    }}
                  >
                    {e.category}
                  </td>
                  <td
                    style={{
                      textAlign: "right",
                      padding: "8px 6px",
                      borderBottom: "1px solid rgba(15,23,42,1)"
                    }}
                  >
                    {e.amount}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
