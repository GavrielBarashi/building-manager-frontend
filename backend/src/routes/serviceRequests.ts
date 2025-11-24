import { Router } from "express";
import { serviceRequests, nextId } from "../data/fakeDb";
import { requireAuth } from "../middleware/requireAuth";

export const serviceRequestsRouter = Router();

serviceRequestsRouter.use(requireAuth);

// GET כל הקריאות
serviceRequestsRouter.get("/", (_req, res) => {
  res.json(serviceRequests);
});

// POST יצירת קריאת שירות חדשה
serviceRequestsRouter.post("/", (req, res) => {
  const { buildingId, apartmentId, residentUserId, type, description } = req.body;

  if (!buildingId || !apartmentId || !residentUserId || !type || !description) {
    return res.status(400).json({ message: "missing required fields" });
  }

  const now = new Date().toISOString();

  const item = {
    id: nextId("sr"),
    buildingId,
    apartmentId,
    residentUserId,
    type,
    description,
    status: "open" as const,
    createdAt: now,
    updatedAt: now,
  };

  // עוקפים את הבדיקות של TypeScript כאן
  serviceRequests.push(item as any);

  return res.status(201).json(item);
});

// PATCH עדכון סטטוס של קריאת שירות
serviceRequestsRouter.patch("/:id/status", (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  const item = serviceRequests.find((s) => s.id === id);
  if (!item) {
    return res.status(404).json({ message: "service request not found" });
  }

  (item as any).status = status;
  (item as any).updatedAt = new Date().toISOString();

  return res.json(item);
});
