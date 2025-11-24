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

export const ResidentLayout: React.FC = () => {
  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
        direction: "rtl",
        fontFamily:
          'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        background: "#020617"
      }}
    >
      <aside
        style={{
          width: 240,
          padding: 20,
          boxSizing: "border-box",
          borderLeft: "1px solid rgba(148,163,184,0.3)",
          background:
            "radial-gradient(circle at top, rgba(96,165,250,0.18), transparent 55%), #020617",
          color: "#e2e8f0",
          display: "flex",
          flexDirection: "column"
        }}
      >
        <div style={{ marginBottom: 12 }}>
          <div style={{ fontSize: 18, fontWeight: 600 }}>אזור דייר</div>
          <div style={{ fontSize: 12, color: "#64748b" }}>הכל על הדירה והתשלומים</div>
        </div>
        <nav style={navContainerStyle}>
          <NavLink
            to="/resident/home"
            style={({ isActive }) => ({
              ...linkBaseStyle,
              backgroundColor: isActive ? "#2563eb" : "transparent",
              color: isActive ? "#f9fafb" : "#e2e8f0"
            })}
          >
            בית
          </NavLink>
          <NavLink
            to="/resident/payments"
            style={({ isActive }) => ({
              ...linkBaseStyle,
              backgroundColor: isActive ? "#2563eb" : "transparent",
              color: isActive ? "#f9fafb" : "#e2e8f0"
            })}
          >
            תשלומים וקבלות
          </NavLink>
          <NavLink
            to="/resident/service-requests"
            style={({ isActive }) => ({
              ...linkBaseStyle,
              backgroundColor: isActive ? "#2563eb" : "transparent",
              color: isActive ? "#f9fafb" : "#e2e8f0"
            })}
          >
            תקלות
          </NavLink>
          <NavLink
            to="/resident/messages"
            style={({ isActive }) => ({
              ...linkBaseStyle,
              backgroundColor: isActive ? "#2563eb" : "transparent",
              color: isActive ? "#f9fafb" : "#e2e8f0"
            })}
          >
            הודעות
          </NavLink>
          <NavLink
            to="/resident/profile"
            style={({ isActive }) => ({
              ...linkBaseStyle,
              backgroundColor: isActive ? "#2563eb" : "transparent",
              color: isActive ? "#f9fafb" : "#e2e8f0"
            })}
          >
            פרופיל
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
            "radial-gradient(circle at top right, rgba(59,130,246,0.15), transparent 55%), #020617",
          color: "#e2e8f0"
        }}
      >
        <div
          style={{
            maxWidth: 900,
            margin: "0 auto",
            background: "rgba(15,23,42,0.9)",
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
