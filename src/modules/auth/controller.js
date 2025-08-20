import { PrismaClient } from "@prisma/client";
import { genSalt, hash, compare } from "bcrypt";
import jwt from "jsonwebtoken";
import { id } from "zod/v4/locales";

const generatedPassword = async (password) => {
  const salt = await genSalt();
  return await hash(password, salt);
};

const maxAge = 3 * 24 * 60 * 60;

const createToken = (email, id, role) => {
  return jwt.sign({ email, id, role }, process.env.JWT_SECRET, {
    expiresIn: maxAge,
  });
};

export const register = async (req, res, next) => {
  try {
    const prisma = new PrismaClient();
    const { email, password, fullName, role } = req.body;
    if (email && password) {
      const existingUser = await prisma.user.findUnique({ where: { email } });
      if (existingUser) {
        return res.status(409).json({ message: "Email already exists" });
      }
      const user = await prisma.user.create({
        data: {
          email,
          fullName,
          role: role || "CLIENT",
          password: await generatedPassword(password),
        },
      });
      return res.status(201).json({
        message: "User created successfully",
        user: { id: user.id, email: user.email },
        token: createToken(email, user.id, user.role),
      });
    }
    return res.status(400).json({ message: "Email and password are required" });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const login = async (req, res, next) => {
  try {
    const prisma = new PrismaClient();
    const { email, password } = req.body;
    if (email && password) {
      const user = await prisma.user.findUnique({
        where: { email },
      });
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      const authenticated = await compare(password, user.password);

      if (!authenticated) {
        return res.status(401).json({ message: "Invalid password" });
      }

      return res.status(200).json({
        message: "Login successful",
        user: { id: user.id, email: user.email, role: user.role },
        token: createToken(email, user.id, user.role),
      });
    }
    return res.status(400).json({ message: "Email and password are required" });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: "Internal server error" });
  }
};
