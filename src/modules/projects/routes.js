import { Router } from "express";
import { requireAuth } from "../../middlewares/auth.js";
import { allow } from "../../middlewares/rbac.js";
import { validate } from "../../middlewares/validate.js";
import {
  createProjectSchema,
  listProjectsQuery,
  updateProjectSchema,
} from "./schemas.js";
import * as svc from "./service.js";
import * as ctrl from "./controller.js";

export const projectsRouter = Router();

projectsRouter.get(
  "/",
  validate({ query: listProjectsQuery }),
  async (req, res, next) => {
    try {
      const q = req.query;
      res.json(await svc.listProjects(q));
    } catch (e) {
      next(e);
    }
  }
);

projectsRouter.get("/:id", async (req, res, next) => {
  try {
    res.json(await ctrl.getProject(req.params.id));
  } catch (e) {
    next(e);
  }
});

projectsRouter.post(
  "/",
  requireAuth,
  allow("CLIENT"),
  validate({ body: createProjectSchema }),
  async (req, res, next) => {
    try {
      // console.log("Request body before sending to createProject:", req.body);
      // console.log("Authenticated user:", req.user);
      const created = await ctrl.createProject({
        ...req.body,
        client: req.user.id,
      });
      res.status(201).json(created);
    } catch (e) {
      next(e);
    }
  }
);

projectsRouter.patch(
  "/:id",
  requireAuth,
  allow("CLIENT"),
  validate({ body: updateProjectSchema }),
  async (req, res, next) => {
    try {
      res.json(await ctrl.updateProject(req.params.id, req.body, req.user.id));
    } catch (e) {
      next(e);
    }
  }
);

projectsRouter.delete(
  "/:id",
  requireAuth,
  allow("CLIENT"),
  async (req, res, next) => {
    try {
      res.json(await ctrl.deleteProject(req.params.id, req.user.id));
    } catch (e) {
      next(e);
    }
  }
);

projectsRouter.post(
  "/:id/open",
  requireAuth,
  allow("CLIENT"),
  async (req, res, next) => {
    try {
      res.json(await ctrl.openProject(req.params.id, req.user.id));
    } catch (e) {
      next(e);
    }
  }
);

projectsRouter.post(
  "/:id/close",
  requireAuth,
  allow("CLIENT", "ADMIN"),
  async (req, res, next) => {
    try {
      res.json(await ctrl.closeProject(req.params.id, req.user));
    } catch (e) {
      next(e);
    }
  }
);
