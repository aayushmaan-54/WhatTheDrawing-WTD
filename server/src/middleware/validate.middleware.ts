import type { Request, Response, NextFunction } from "express";
import { safeParse, type GenericSchema } from "valibot";
import { UnprocessableEntity } from "@/lib";

type RequestSource = "body" | "query" | "params";

export const validate =
  (schema: GenericSchema, source: RequestSource = "body") =>
  (req: Request, _res: Response, next: NextFunction) => {
    const result = safeParse(schema, req[source]);

    if (!result.success) {
      const errors = result.issues.map((issue) => ({
        field: issue.path?.map((p) => p.key).join(".") || source,
        message: issue.message,
      }));

      return next(new UnprocessableEntity("Validation failed", errors));
    }

    req[source] = result.output;
    next();
  };
