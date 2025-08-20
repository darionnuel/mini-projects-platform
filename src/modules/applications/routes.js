import { Router } from "express";
import { requireAuth } from "../../middlewares/auth.js";
import { allow } from "../../middlewares/rbac.js";
import { validate } from "../../middlewares/validate.js";
import { createApplicationSchema } from "./schemas.js";
import * as svc from "./service.js";

export const applicationsRouter = Router();

applicationsRouter.post(
  "/:id/applications",
  requireAuth,
  allow("FREELANCER"),
  validate({ body: createApplicationSchema }),
  async (req, res, next) => {
    try {
      const created = await svc.createApplication({
        projectId: req.params.id,
        freelancerId: req.user.id,
        coverLetter: req.body.coverLetter,
        bidAmount: req.body.bidAmount,
      });
      res.status(201).json(created);
    } catch (e) {
      next(e);
    }
  }
);

applicationsRouter.get(
  "/:id/applications",
  requireAuth,
  allow("CLIENT", "ADMIN"),
  async (req, res, next) => {
    try {
      res.json(await svc.listApplicationsForProject(req.params.id, req.user));
    } catch (e) {
      next(e);
    }
  }
);

applicationsRouter.get(
  "/me/applications",
  requireAuth,
  allow("FREELANCER"),
  async (req, res, next) => {
    try {
      res.json(await svc.listMyApplications(req.user.id));
    } catch (e) {
      next(e);
    }
  }
);
