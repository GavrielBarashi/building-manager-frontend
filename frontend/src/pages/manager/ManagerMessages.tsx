import React, { useEffect, useState } from "react";
import { api } from "../../api/client";

export const ManagerMessages: React.FC = () => {
  const [rows, setRows] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    api<any[]>("/messages")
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
      <h1 style={{ marginTop: 0, marginBottom: 4, fontSize: 22 }}>הודעות ועד לדיירים</h1>
      <p style={{ marginTop: 0, marginBottom: 12, fontSize: 14, color: "#94a3b8" }}>
        כל ההודעות שנשלחו לדיירים בנושאי גבייה, תקלות ועדכונים.
      </p>

      {loading && <div style={{ fontSize: 14, color: "#94a3b8" }}>טוען הודעות...</div>}

      {!loading && rows.length === 0 && (
        <div style={{ fontSize: 14, color: "#94a3b8" }}>אין הודעות להצגה.</div>
      )}

      {!loading && rows.length > 0 && (
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {rows.map((m) => (
            <div
              key={m.id}
              style={{
                borderRadius: 16,
                padding: 12,
                background: "rgba(15,23,42,0.9)",
                border: "1px solid rgba(30,64,175,0.8)"
              }}
            >
              <div style={{ fontSize: 13, color: "#64748b", marginBottom: 4 }}>{m.createdAt}</div>
              <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 4 }}>{m.title}</div>
              <div style={{ fontSize: 14 }}>{m.content}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
