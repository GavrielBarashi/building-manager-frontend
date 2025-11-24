import { Router } from "express";
import { payments, paymentCycles, nextId, receipts } from "../data/fakeDb";
import { requireAuth } from "../middleware/requireAuth";

export const paymentsRouter = Router();

// כל הנתיבים מוגנים
paymentsRouter.use(requireAuth);

// =============================
// קבלת רשימת תשלומים לפי מחזור
// =============================
paymentsRouter.get("/cycle/:cycleId", (req, res) => {
  const { cycleId } = req.params;

  const cycle = paymentCycles.find((c) => c.id === cycleId);
  if (!cycle) {
    return res.status(404).json({ message: "payment cycle not found" });
  }

  const cyclePayments = payments.filter((p) => p.paymentCycleId === cycleId);

  return res.json({
    success: true,
    cycle,
    items: cyclePayments
  });
});

// =============================
// דיווח דייר על תשלום
// =============================
paymentsRouter.post("/report", (req, res) => {
  const {
    paymentCycleId,
    paymentMethod,
    amount,
    datePaid,
    evidenceUrl,
    residentUserId
  } = req.body;

  if (!paymentCycleId || !paymentMethod || !amount || !datePaid || !residentUserId) {
    return res.status(400).json({ message: "missing required fields" });
  }

  const payment = payments.find(
    (p) =>
      p.paymentCycleId === paymentCycleId &&
      p.residentUserId === residentUserId
  );

  if (!payment) {
    return res.status(404).json({ message: "payment record not found" });
  }

  payment.amountPaid = amount;
  payment.paymentMethod = paymentMethod;
  payment.datePaid = datePaid;
  payment.evidenceUrl = evidenceUrl;
  payment.status = "pending";

  return res.status(201).json({
    success: true,
    item: payment
  });
});

// ==========================================
// מנהל מאשר תשלום ויוצר קבלה (receipt)
// ==========================================
paymentsRouter.post("/:id/approve", (req, res) => {
  const { id } = req.params;

  const payment = payments.find((p) => p.id === id);
  if (!payment) {
    return res.status(404).json({ message: "payment not found" });
  }

  const receiptId = nextId("receipt");
  const serialNumber = receipts.length + 1;

  const receipt = {
    id: receiptId,
    paymentId: payment.id,
    pdfUrl: `/static/receipts/${receiptId}.pdf`,
    issueDate: new Date().toISOString(),
    serialNumber,
    signatureHash: "stub-signature",
    createdAt: new Date().toISOString()
  };

  receipts.push(receipt);

  payment.status = "paid";
  payment.receiptId = receiptId;

  return res.json({
    success: true,
    payment,
    receipt
  });
});

// ========================================
// מנהל מסמן תשלום כ"בוצע" באופן ידני
// ========================================
paymentsRouter.post("/manual", (req, res) => {
  const { paymentId, amount, paymentMethod, datePaid } = req.body;

  if (!paymentId || !amount || !paymentMethod || !datePaid) {
    return res.status(400).json({ message: "missing required fields" });
  }

  const payment = payments.find((p) => p.id === paymentId);
  if (!payment) {
    return res.status(404).json({ message: "payment not found" });
  }

  payment.amountPaid = amount;
  payment.paymentMethod = paymentMethod;
  payment.datePaid = datePaid;
  payment.status = "paid";

  return res.json({
    success: true,
    item: payment
  });
});
