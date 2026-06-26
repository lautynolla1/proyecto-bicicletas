import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

// Extiende el tipo Request para incluir el usuario autenticado
export interface AuthRequest extends Request {
  userId?: string;
  userEmail?: string;
}

export function authMiddleware(
  req: AuthRequest,
  res: Response,
  next: NextFunction
): void {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    res.status(401).json({ error: "Token no proporcionado" });
    return;
  }

  const token = authHeader.split(" ")[1];
  const jwtSecret = process.env.JWT_SECRET;

  if (!jwtSecret) {
    res.status(500).json({ error: "JWT_SECRET no configurado en el servidor" });
    return;
  }

  try {
    const payload = jwt.verify(token, jwtSecret) as {
      userId: string;
      email: string;
    };
    req.userId = payload.userId;
    req.userEmail = payload.email;
    next();
  } catch (error) {
    res.status(401).json({ error: "Token inválido o expirado" });
  }
}
