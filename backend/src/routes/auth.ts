import { Router } from "express";
import { users } from "../data/fakeDb";
import { Role } from "../domain/models";

export const authRouter = Router();

interface TokenPayload {
  userId: string;
  role: Role;
}

function createToken(payload: TokenPayload): string {
  const json = JSON.stringify(payload);
  return Buffer.from(json, "utf8").toString("base64");
}

authRouter.post("/login", (req, res) => {
  const { email, password } = req.body as { email?: string; password?: string };

  if (!email || !password) {
    return res.status(400).json({ message: "email and password are required" });
  }

  // חיפוש לפי מייל
  const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
  if (!user) {
    return res.status(401).json({ message: "user not found" });
  }

  // בדיקת סיסמה אמיתית מתוך ה-fakeDb
  if (user.password !== password) {
    return res.status(401).json({ message: "invalid password" });
  }

  const token = createToken({ userId: user.id, role: user.role });

  return res.json({
    token,
    user: {
      id: user.id,
      fullName: user.fullName,
      email: user.email,
      phone: user.phone,
      role: user.role,
      status: user.status
    }
  });
});
