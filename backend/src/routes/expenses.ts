import { Router } from "express";
import { expenses, nextId } from "../data/fakeDb";
import { requireAuth } from "../middleware/requireAuth";

export const expensesRouter = Router();

// כל הנתיבים מחייבים התחברות
expensesRouter.use(requireAuth);

// =============================
// החזרת כל ההוצאות
// =============================
expensesRouter.get("/", (_req, res) => {
  return res.json({
    success: true,
    items: expenses
  });
});

// =============================
// יצירת הוצאה חדשה
// =============================
expensesRouter.post("/", (req, res) => {
  const { buildingId, supplierName, category, amount, date } = req.body;

  if (!buildingId || !supplierName || !category || !amount || !date) {
    return res.status(400).json({ message: "missing required fields" });
  }

  const expense = {
    id: nextId("exp"),
    buildingId,
    supplierName,
    category,
    amount,
    date,
    createdAt: new Date().toISOString()
  };

  expenses.push(expense);

  return res.status(201).json({
    success: true,
    item: expense
  });
});
