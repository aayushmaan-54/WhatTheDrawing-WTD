import { Unauthorized } from "@/lib";
import type { Request, Response, NextFunction } from "express";

export const authenticate = async (
  req: Request,
  _res: Response,
  next: NextFunction,
) => {
  const accessTokenHeader = req.headers.authorization;

  if (!accessTokenHeader?.startsWith("Bearer ")) {
    throw new Unauthorized("No Access token provided");
  }

  // Implementation logic for Clerk:
  // const auth = getAuth(req);
  // if (!auth.userId) throw new Unauthorized();

  next();
};
