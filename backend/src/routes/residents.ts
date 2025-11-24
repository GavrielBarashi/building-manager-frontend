import { Router } from "express";
import { residentLinks, users, apartments } from "../data/fakeDb";
import { requireAuth } from "../middleware/requireAuth";

export const residentsRouter = Router();

// כל הנתיבים מחייבים התחברות
residentsRouter.use(requireAuth);

// החזרת כל הדיירים עם הפרטים המלאים
residentsRouter.get("/", (_req, res) => {
  const result = residentLinks.map((link) => {
    const user = users.find((u) => u.id === link.userId);
    const apartment = apartments.find((a) => a.id === link.apartmentId);

    return {
      userId: link.userId,
      apartmentId: link.apartmentId,
      apartment,
      user
    };
  });

  return res.json(result);
});
