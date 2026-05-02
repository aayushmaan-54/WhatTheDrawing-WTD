import { CONFIG } from "@/config";

export const cookieOptions = {
  httpOnly: true, // XSS protection
  secure: CONFIG.isProd, // Only sent over HTTPS
  sameSite: "lax" as const, // CSRF protection
  path: "/",
  priority: "high" as const,
};
