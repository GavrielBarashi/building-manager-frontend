import React, { useEffect, useState } from "react";
import { api } from "../../api/client";

export const ManagerPayments: React.FC = () => {
  const [data, setData] = useState<any | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    api<any>("/payments/cycle/pc1")
      .then((res) => {
        setData(res);
        setLoading(false);
      })
      .catch((e) => {
        console.error(e);
        setLoading(false);
      });
  }, []);

  const payments = data && data.payments ? data.payments : [];

  return (
    <div>
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 12
        }}
      >
        <div>
          <h1 style={{ marginTop: 0, marginBottom: 4, fontSize: 22 }}>ניהול תשלומים וגבייה</h1>
          <p style={{ margin: 0, fontSize: 14, color: "#94a3b8" }}>
            מעקב אחרי מחזור התשלום הנוכחי וסטטוס הגבייה מכל הדיירים.
          </p>
        </div>
        {data && data.cycle && (
          <div
            style={{
              padding: "6px 12px",
              borderRadius: 999,
              fontSize: 12,
              border: "1px solid rgba(45,212,191,0.6)",
              background: "rgba(15,118,110,0.2)",
              color: "#a7f3d0"
            }}
          >
            מחזור {data.cycle.name} · מצב: {data.cycle.status}
          </div>
        )}
      </header>

      {loading && <div style={{ fontSize: 14, color: "#94a3b8" }}>טוען נתוני תשלומים...</div>}

      {!loading && payments.length === 0 && (
        <div style={{ fontSize: 14, color: "#94a3b8" }}>אין תשלומים להצגה במחזור זה.</div>
      )}

      {!loading && payments.length > 0 && (
        <section style={{ marginTop: 8 }}>
          <h2 style={{ fontSize: 16, marginBottom: 8 }}>כל התשלומים במחזור</h2>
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
                    דייר
                  </th>
                  <th
                    style={{
                      textAlign: "right",
                      padding: "8px 6px",
                      borderBottom: "1px solid rgba(51,65,85,0.9)",
                      color: "#cbd5f5"
                    }}
                  >
                    סכום לחיוב
                  </th>
                  <th
                    style={{
                      textAlign: "right",
                      padding: "8px 6px",
                      borderBottom: "1px solid rgba(51,65,85,0.9)",
                      color: "#cbd5f5"
                    }}
                  >
                    סכום ששולם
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
                </tr>
              </thead>
              <tbody>
                {payments.map((p: any) => (
                  <tr key={p.id} style={{ background: "rgba(15,23,42,0.9)" }}>
                    <td
                      style={{
                        textAlign: "right",
                        padding: "8px 6px",
                        borderBottom: "1px solid rgba(15,23,42,1)"
                      }}
                    >
                      {p.residentUserId}
                    </td>
                    <td
                      style={{
                        textAlign: "right",
                        padding: "8px 6px",
                        borderBottom: "1px solid rgba(15,23,42,1)"
                      }}
                    >
                      ₪{p.amountDue}
                    </td>
                    <td
                      style={{
                        textAlign: "right",
                        padding: "8px 6px",
                        borderBottom: "1px solid rgba(15,23,42,1)"
                      }}
                    >
                      ₪{p.amountPaid}
                    </td>
                    <td
                      style={{
                        textAlign: "right",
                        padding: "8px 6px",
                        borderBottom: "1px solid rgba(15,23,42,1)"
                      }}
                    >
                      {p.status}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
};
