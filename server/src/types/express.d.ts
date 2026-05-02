import "express";

declare module "express-serve-static-core" {
  interface Request {
    id: string; // Req Id: Pino HTTP
    log: import("pino").Logger; // Logger instance from Pino HTTP
  }
}
