import { Router } from "express";
import { receipts } from "../data/fakeDb";
import { requireAuth } from "../middleware/requireAuth";

export const receiptsRouter = Router();

receiptsRouter.use(requireAuth);

// simple listing endpoint
receiptsRouter.get("/", (_req, res) => {
  res.json(receipts);
});

// GET /receipts/:id/download – here just returns JSON instead of real PDF
receiptsRouter.get("/:id/download", (req, res) => {
  const { id } = req.params;
  const receipt = receipts.find((r) => r.id === id);
  if (!receipt) {
    return res.status(404).json({ message: "receipt not found" });
  }
  res.json({
    message: "PDF generation not implemented in this skeleton",
    receipt
  });
});