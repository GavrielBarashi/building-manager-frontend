import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { ManagerLogin } from "./pages/manager/ManagerLogin";
import { ManagerDashboard } from "./pages/manager/ManagerDashboard";
import { ManagerResidents } from "./pages/manager/ManagerResidents";
import { ManagerPayments } from "./pages/manager/ManagerPayments";
import { ManagerServiceRequests } from "./pages/manager/ManagerServiceRequests";
import { ManagerExpenses } from "./pages/manager/ManagerExpenses";
import { ManagerMessages } from "./pages/manager/ManagerMessages";
import { ManagerReceipts } from "./pages/manager/ManagerReceipts";
import { ManagerSettings } from "./pages/manager/ManagerSettings";
import { ResidentHome } from "./pages/resident/ResidentHome";
import { ResidentPayments } from "./pages/resident/ResidentPayments";
import { ResidentServiceRequests } from "./pages/resident/ResidentServiceRequests";
import { ResidentMessages } from "./pages/resident/ResidentMessages";
import { ResidentProfile } from "./pages/resident/ResidentProfile";
import { ManagerLayout } from "./layouts/ManagerLayout";
import { ResidentLayout } from "./layouts/ResidentLayout";

export const App: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/manager/login" />} />
      <Route path="/manager/login" element={<ManagerLogin />} />
      <Route element={<ManagerLayout />}>
        <Route path="/manager/dashboard" element={<ManagerDashboard />} />
        <Route path="/manager/residents" element={<ManagerResidents />} />
        <Route path="/manager/payments" element={<ManagerPayments />} />
        <Route path="/manager/service-requests" element={<ManagerServiceRequests />} />
        <Route path="/manager/expenses" element={<ManagerExpenses />} />
        <Route path="/manager/messages" element={<ManagerMessages />} />
        <Route path="/manager/receipts" element={<ManagerReceipts />} />
        <Route path="/manager/settings" element={<ManagerSettings />} />
      </Route>
      <Route element={<ResidentLayout />}>
        <Route path="/resident/home" element={<ResidentHome />} />
        <Route path="/resident/payments" element={<ResidentPayments />} />
        <Route path="/resident/service-requests" element={<ResidentServiceRequests />} />
        <Route path="/resident/messages" element={<ResidentMessages />} />
        <Route path="/resident/profile" element={<ResidentProfile />} />
      </Route>
    </Routes>
  );
};