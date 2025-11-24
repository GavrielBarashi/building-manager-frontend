import { Router } from "express";
import { messages, nextId } from "../data/fakeDb";
import { requireAuth } from "../middleware/requireAuth";

export const messagesRouter = Router();

messagesRouter.use(requireAuth);

messagesRouter.get("/", (_req, res) => {
  res.json(messages);
});

messagesRouter.post("/", (req, res) => {
  const { buildingId, title, content, audience, type, scheduledFor } = req.body;
  if (!buildingId || !title || !content || !audience || !type) {
    return res.status(400).json({ message: "missing required fields" });
  }
  const msg = {
    id: nextId("msg"),
    buildingId,
    title,
    content,
    audience,
    type,
    scheduledFor: scheduledFor || null,
    createdAt: new Date().toISOString()
  };
  messages.push(msg as any);
  res.status(201).json(msg);
});