import { Router } from "express";
import { buildings } from "../data/fakeDb";
import { requireAuth } from "../middleware/requireAuth";

export const buildingsRouter = Router();

// כל הנתיבים כאן חייבים התחברות
buildingsRouter.use(requireAuth);

// החזרת כל הבניינים
buildingsRouter.get("/", (_req, res) => {
  return res.json({
    success: true,
    items: buildings
  });
});

// החזרת בניין לפי ID (לשימוש עתידי במסכים)
buildingsRouter.get("/:id", (req, res) => {
  const { id } = req.params;

  const building = buildings.find((b) => b.id === id);

  if (!building) {
    return res.status(404).json({ message: "building not found" });
  }

  return res.json({
    success: true,
    item: building
  });
});
