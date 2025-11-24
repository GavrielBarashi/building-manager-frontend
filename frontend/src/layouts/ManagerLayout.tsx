import React from "react";
import { Outlet, NavLink } from "react-router-dom";

const linkBaseStyle: React.CSSProperties = {
  padding: "8px 12px",
  borderRadius: 999,
  textDecoration: "none",
  fontSize: 14,
  display: "block"
};

const navContainerStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: 6,
  marginTop: 16
};

export const ManagerLayout: React.FC = () => {
  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
        direction: "rtl",
        fontFamily:
          'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        background: "#0b1120"
      }}
    >
      <aside
        style={{
          width: 250,
          padding: 20,
          boxSizing: "border-box",
          borderLeft: "1px solid rgba(148,163,184,0.3)",
          background:
            "radial-gradient(circle at top, rgba(56,189,248,0.15), transparent 55%), #020617",
          color: "#e2e8f0",
          display: "flex",
          flexDirection: "column"
        }}
      >
        <div style={{ marginBottom: 12 }}>
          <div style={{ fontSize: 18, fontWeight: 600 }}>ניהול הבניין</div>
          <div style={{ fontSize: 12, color: "#64748b" }}>אזור מנהל</div>
        </div>
        <nav style={navContainerStyle}>
          <NavLink
            to="/manager/dashboard"
            style={({ isActive }) => ({
              ...linkBaseStyle,
              backgroundColor: isActive ? "#0f766e" : "transparent",
              color: isActive ? "#f9fafb" : "#e2e8f0"
            })}
          >
            דשבורד
          </NavLink>
          <NavLink
            to="/manager/residents"
            style={({ isActive }) => ({
              ...linkBaseStyle,
              backgroundColor: isActive ? "#0f766e" : "transparent",
              color: isActive ? "#f9fafb" : "#e2e8f0"
            })}
          >
            דיירים ודירות
          </NavLink>
          <NavLink
            to="/manager/payments"
            style={({ isActive }) => ({
              ...linkBaseStyle,
              backgroundColor: isActive ? "#0f766e" : "transparent",
              color: isActive ? "#f9fafb" : "#e2e8f0"
            })}
          >
            תשלומים וגבייה
          </NavLink>
          <NavLink
            to="/manager/expenses"
            style={({ isActive }) => ({
              ...linkBaseStyle,
              backgroundColor: isActive ? "#0f766e" : "transparent",
              color: isActive ? "#f9fafb" : "#e2e8f0"
            })}
          >
            הוצאות
          </NavLink>
          <NavLink
            to="/manager/service-requests"
            style={({ isActive }) => ({
              ...linkBaseStyle,
              backgroundColor: isActive ? "#0f766e" : "transparent",
              color: isActive ? "#f9fafb" : "#e2e8f0"
            })}
          >
            תקלות
          </NavLink>
          <NavLink
            to="/manager/messages"
            style={({ isActive }) => ({
              ...linkBaseStyle,
              backgroundColor: isActive ? "#0f766e" : "transparent",
              color: isActive ? "#f9fafb" : "#e2e8f0"
            })}
          >
            הודעות ועד
          </NavLink>
          <NavLink
            to="/manager/receipts"
            style={({ isActive }) => ({
              ...linkBaseStyle,
              backgroundColor: isActive ? "#0f766e" : "transparent",
              color: isActive ? "#f9fafb" : "#e2e8f0"
            })}
          >
            קבלות
          </NavLink>
          <NavLink
            to="/manager/settings"
            style={({ isActive }) => ({
              ...linkBaseStyle,
              backgroundColor: isActive ? "#0f766e" : "transparent",
              color: isActive ? "#f9fafb" : "#e2e8f0"
            })}
          >
            הגדרות בניין
          </NavLink>
        </nav>
      </aside>
      <main
        style={{
          flex: 1,
          padding: 24,
          boxSizing: "border-box",
          overflow: "auto",
          background:
            "radial-gradient(circle at top left, rgba(45,212,191,0.1), transparent 55%), #020617",
          color: "#e2e8f0"
        }}
      >
        <div
          style={{
            maxWidth: 1100,
            margin: "0 auto",
            background: "rgba(15,23,42,0.85)",
            borderRadius: 24,
            padding: 24,
            boxShadow: "0 18px 45px rgba(15,23,42,0.7)",
            minHeight: "calc(100vh - 48px)"
          }}
        >
          <Outlet />
        </div>
      </main>
    </div>
  );
};
