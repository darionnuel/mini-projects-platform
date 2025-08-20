import { Router } from "express";
import { authLimiter } from "../../middlewares/rateLimit.js";
import { validate } from "../../middlewares/validate.js";
import { registerSchema, loginSchema } from "./schemas.js";
import * as ctrl from "./controller.js";

const authRouter = Router();

authRouter.post(
  "/register",
  authLimiter,
  validate({ body: registerSchema }),
  async (req, res, next) => {
    try {
      await ctrl.register(req, res, next);
    } catch (e) {
      next(e);
    }
  }
);

authRouter.post(
  "/login",
  authLimiter,
  validate({ body: loginSchema }),
  async (req, res, next) => {
    try {
      await ctrl.login(req, res, next);
    } catch (e) {
      next(e);
    }
  }
);

export default authRouter;
