export type Role = "manager" | "resident" | "admin";

export interface Building {
  id: string;
  name: string;
  address: string;
  unitsCount: number;
  logoUrl?: string;
  currency: "ILS";
  timezone: string;
}

export interface Apartment {
  id: string;
  buildingId: string;
  number: string;
  floor: number;
}

export interface User {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  role: Role;
  status: "active" | "inactive";
  password: string; // ← הוספתי את השדה שחסר כדי למנוע את השגיאה
}

export interface ResidentLink {
  userId: string;
  apartmentId: string;
  startDate: string;
  endDate?: string | null;
}

export interface PaymentCycle {
  id: string;
  buildingId: string;
  periodMonth: number;
  periodYear: number;
  amount: number;
  dueDate: string;
  status: "open" | "closed";
}

export type PaymentStatus = "unpaid" | "pending" | "paid";

export type PaymentMethod = "bit" | "paybox" | "bank" | "cash" | "unknown";

export interface Payment {
  id: string;
  paymentCycleId: string;
  residentUserId: string;
  amountDue: number;
  amountPaid: number;
  status: PaymentStatus;
  paymentMethod: PaymentMethod;
  evidenceUrl?: string;
  datePaid?: string;
  receiptId?: string;
}

export interface Expense {
  id: string;
  buildingId: string;
  supplierName: string;
  category:
    | "cleaning"
    | "elevator"
    | "electricity"
    | "insurance"
    | "garden"
    | "other";
  amount: number;
  date: string;
  attachmentId?: string;
}

export interface ServiceRequest {
  id: string;
  buildingId: string;
  apartmentId: string;
  residentUserId: string;
  type:
    | "elevator"
    | "electricity"
    | "cleaning"
    | "gate"
    | "parking"
    | "other";
  description: string;
  status: "open" | "in_process" | "completed" | "closed";
  createdAt: string;
  updatedAt: string;
}

export interface Message {
  id: string;
  buildingId: string;
  title: string;
  content: string;
  audience: "all" | "residents";
  type: "normal" | "urgent";
  scheduledFor?: string | null;
  createdAt: string;
}

export interface Receipt {
  id: string;
  paymentId: string;
  pdfUrl: string;
  issueDate: string;
  serialNumber: number;
  signatureHash: string;
  createdAt: string;
}
