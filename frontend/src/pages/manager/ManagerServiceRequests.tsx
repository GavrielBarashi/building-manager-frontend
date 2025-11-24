import React, { useEffect, useState } from "react";
import { api } from "../../api/client";

export const ManagerServiceRequests: React.FC = () => {
  const [rows, setRows] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    api<any[]>("/service-requests")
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
      <h1 style={{ marginTop: 0, marginBottom: 4, fontSize: 22 }}>קריאות שירות ותקלות</h1>
      <p style={{ marginTop: 0, marginBottom: 12, fontSize: 14, color: "#94a3b8" }}>
        ניהול תקלות מדיירים, סטטוס טיפול וסוג התקלה.
      </p>

      {loading && <div style={{ fontSize: 14, color: "#94a3b8" }}>טוען תקלות...</div>}

      {!loading && rows.length === 0 && (
        <div style={{ fontSize: 14, color: "#94a3b8" }}>אין תקלות פתוחות כרגע.</div>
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
                  מזהה
                </th>
                <th
                  style={{
                    textAlign: "right",
                    padding: "8px 6px",
                    borderBottom: "1px solid rgba(51,65,85,0.9)",
                    color: "#cbd5f5"
                  }}
                >
                  דירה
                </th>
                <th
                  style={{
                    textAlign: "right",
                    padding: "8px 6px",
                    borderBottom: "1px solid rgba(51,65,85,0.9)",
                    color: "#cbd5f5"
                  }}
                >
                  סוג
                </th>
                <th
                  style={{
                    textAlign: "right",
                    padding: "8px 6px",
                    borderBottom: "1px solid rgba(51,65,85,0.9)",
                    color: "#cbd5f5"
                  }}
                >
                  סטטוס
                </th>
                <th
                  style={{
                    textAlign: "right",
                    padding: "8px 6px",
                    borderBottom: "1px solid rgba(51,65,85,0.9)",
                    color: "#cbd5f5"
                  }}
                >
                  תיאור
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} style={{ background: "rgba(15,23,42,0.9)" }}>
                  <td
                    style={{
                      textAlign: "right",
                      padding: "8px 6px",
                      borderBottom: "1px solid rgba(15,23,42,1)"
                    }}
                  >
                    {r.id}
                  </td>
                  <td
                    style={{
                      textAlign: "right",
                      padding: "8px 6px",
                      borderBottom: "1px solid rgba(15,23,42,1)"
                    }}
                  >
                    {r.apartmentId}
                  </td>
                  <td
                    style={{
                      textAlign: "right",
                      padding: "8px 6px",
                      borderBottom: "1px solid rgba(15,23,42,1)"
                    }}
                  >
                    {r.type}
                  </td>
                  <td
                    style={{
                      textAlign: "right",
                      padding: "8px 6px",
                      borderBottom: "1px solid rgba(15,23,42,1)"
                    }}
                  >
                    {r.status}
                  </td>
                  <td
                    style={{
                      textAlign: "right",
                      padding: "8px 6px",
                      borderBottom: "1px solid rgba(15,23,42,1)"
                    }}
                  >
                    {r.description}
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
