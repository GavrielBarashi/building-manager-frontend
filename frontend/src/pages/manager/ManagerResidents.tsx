import React, { useEffect, useState } from "react";
import { api } from "../../api/client";

export const ManagerResidents: React.FC = () => {
  const [rows, setRows] = useState<any[]>([]);

  useEffect(() => {
    api<any[]>("/residents")
      .then(setRows)
      .catch((e) => console.error(e));
  }, []);

  return (
    <div>
      <h1 style={{ marginTop: 0, marginBottom: 16, fontSize: 22 }}>ניהול דיירים ודירות</h1>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>דירה</th>
            <th>שם דייר</th>
            <th>טלפון</th>
            <th>אימייל</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.apartmentId}>
              <td>{row.apartment?.number}</td>
              <td>{row.user?.fullName}</td>
              <td>{row.user?.phone}</td>
              <td>{row.user?.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};