import { Request, Response, NextFunction } from "express";
import { users, residentLinks, apartments, buildings } from "../data/fakeDb";
import { Role } from "../domain/models";

interface TokenPayload {
  userId: string;
  role: Role;
}

export interface AuthUser {
  id: string;
  role: Role;
  buildingId: string;
  apartmentId?: string;
}

function decodeToken(rawToken: string): TokenPayload | null {
  try {
    const json = Buffer.from(rawToken, "base64").toString("utf8");
    const parsed = JSON.parse(json) as TokenPayload;
    if (!parsed.userId || !parsed.role) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.status(401).json({ message: "Missing Authorization header" });
  }

  const parts = authHeader.split(" ");
  const token = parts.length === 2 ? parts[1] : parts[0];

  if (!token) {
    return res.status(401).json({ message: "Invalid Authorization header" });
  }

  const payload = decodeToken(token);
  if (!payload) {
    return res.status(401).json({ message: "Invalid token" });
  }

  const user = users.find((u) => u.id === payload.userId && u.role === payload.role);
  if (!user) {
    return res.status(401).json({ message: "User not found for token" });
  }

  // Resolve building + apartment for the user
  const link = residentLinks.find((l) => l.userId === user.id);
  const apartment = link ? apartments.find((a) => a.id === link.apartmentId) : undefined;
  const defaultBuilding = buildings[0];
  const buildingId = apartment?.buildingId ?? defaultBuilding?.id ?? "b1";

  const authUser: AuthUser = {
    id: user.id,
    role: user.role,
    buildingId,
    ...(apartment ? { apartmentId: apartment.id } : {})
  };

  (req as any).user = authUser;
  next();
}
