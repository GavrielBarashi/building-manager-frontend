import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../../api/client";

interface LoginResponse {
  token: string;
  user: {
    id: string;
    fullName: string;
    email: string;
    phone: string;
    role: "manager" | "resident" | "admin";
    status: string;
  };
}

export const ManagerLogin: React.FC = () => {
  const [email, setEmail] = useState("gavrielb@chipper.co.il");
  const [password, setPassword] = useState("123456");
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    try {
      const res = await api<LoginResponse>("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password })
      });

      window.localStorage.setItem("token", res.token);
      window.localStorage.setItem("user", JSON.stringify(res.user));

      if (res.user.role === "manager" || res.user.role === "admin") {
        navigate("/manager/dashboard");
      } else if (res.user.role === "resident") {
        navigate("/resident/home");
      } else {
        navigate("/manager/dashboard");
      }
    } catch (err: any) {
      setError(err.message || "שגיאה בהתחברות");
    }
  }

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        direction: "rtl",
        fontFamily:
          'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        background: "linear-gradient(135deg, #0f172a, #1e293b)"
      }}
    >
      <form
        onSubmit={handleSubmit}
        style={{
          width: 360,
          background: "white",
          padding: 28,
          borderRadius: 16,
          boxShadow: "0 18px 45px rgba(15,23,42,0.35)",
          boxSizing: "border-box"
        }}
      >
        <h1
          style={{
            marginTop: 0,
            marginBottom: 8,
            fontSize: 22,
            fontWeight: 600,
            color: "#0f172a"
          }}
        >
          כניסה למערכת ניהול הבניין
        </h1>
        <p style={{ marginTop: 0, marginBottom: 16, fontSize: 14, color: "#64748b" }}>
          התחברות עבור מנהל או דייר לפי המייל והסיסמה שקיבלת.
        </p>
        <label style={{ display: "block", marginBottom: 10, fontSize: 14 }}>
          אימייל
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              width: "100%",
              padding: "9px 10px",
              marginTop: 4,
              borderRadius: 8,
              border: "1px solid #e2e8f0",
              fontSize: 14,
              boxSizing: "border-box"
            }}
          />
        </label>
        <label style={{ display: "block", marginBottom: 10, fontSize: 14 }}>
          סיסמה
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{
              width: "100%",
              padding: "9px 10px",
              marginTop: 4,
              borderRadius: 8,
              border: "1px solid #e2e8f0",
              fontSize: 14,
              boxSizing: "border-box"
            }}
          />
        </label>
        {error && (
          <div
            style={{
              background: "#fee2e2",
              color: "#b91c1c",
              borderRadius: 8,
              padding: "6px 10px",
              marginBottom: 10,
              fontSize: 13
            }}
          >
            {error}
          </div>
        )}
        <button
          type="submit"
          style={{
            width: "100%",
            padding: 10,
            marginTop: 4,
            background: "#0f766e",
            color: "white",
            border: "none",
            borderRadius: 999,
            cursor: "pointer",
            fontSize: 15,
            fontWeight: 500
          }}
        >
          התחברות
        </button>
      </form>
    </div>
  );
};
