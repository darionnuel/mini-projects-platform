import jwt from "jsonwebtoken";
import { env } from "../env.js";

export function requireAuth(req, res, next) {
  const token = req.header("authorization")?.split(" ")[1];
  if (!token) return res.status(401).json({ error: "Unauthorized" });
  try {
    req.user = jwt.verify(token, env.JWT_SECRET);
    next();
  } catch {
    return res.status(401).json({ error: "Invalid token" });
  }
}
