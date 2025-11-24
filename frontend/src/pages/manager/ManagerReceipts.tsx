import React, { useEffect, useState } from "react";
import { api } from "../../api/client";

export const ManagerReceipts: React.FC = () => {
  const [rows, setRows] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    api<any[]>("/receipts")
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
      <h1 style={{ marginTop: 0, marginBottom: 4, fontSize: 22 }}>קבלות ומסמכים</h1>
      <p style={{ marginTop: 0, marginBottom: 12, fontSize: 14, color: "#94a3b8" }}>
        כל הקבלות שהופקו לדיירים עבור מחזורי תשלום שונים.
      </p>

      {loading && <div style={{ fontSize: 14, color: "#94a3b8" }}>טוען קבלות...</div>}

      {!loading && rows.length === 0 && (
        <div style={{ fontSize: 14, color: "#94a3b8" }}>אין קבלות להצגה.</div>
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
                  מספר קבלה
                </th>
                <th
                  style={{
                    textAlign: "right",
                    padding: "8px 6px",
                    borderBottom: "1px solid rgba(51,65,85,0.9)",
                    color: "#cbd5f5"
                  }}
                >
                  תאריך הפקה
                </th>
                <th
                  style={{
                    textAlign: "right",
                    padding: "8px 6px",
                    borderBottom: "1px solid rgba(51,65,85,0.9)",
                    color: "#cbd5f5"
                  }}
                >
                  קובץ PDF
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
                    {r.serialNumber}
                  </td>
                  <td
                    style={{
                      textAlign: "right",
                      padding: "8px 6px",
                      borderBottom: "1px solid rgba(15,23,42,1)"
                    }}
                  >
                    {r.issueDate}
                  </td>
                  <td
                    style={{
                      textAlign: "right",
                      padding: "8px 6px",
                      borderBottom: "1px solid rgba(15,23,42,1)"
                    }}
                  >
                    {r.pdfUrl}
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
