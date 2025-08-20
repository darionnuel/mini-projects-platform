import { ZodError } from "zod";

export const validate = (schemas) => (req, _res, next) => {
  try {
    if (schemas.body) {
      const parsed = schemas.body.parse(req.body ?? {});
      Object.assign(req.body, parsed);
    }
    if (schemas.query) {
      const parsed = schemas.query.parse(req.query ?? {});
      Object.assign(req.query, parsed);
    }
    if (schemas.params) {
      const parsed = schemas.params.parse(req.params ?? {});
      Object.assign(req.params, parsed);
    }
    next();
  } catch (err) {
    if (err instanceof ZodError) {
      return next(err);
    }
    next(err);
  }
};
