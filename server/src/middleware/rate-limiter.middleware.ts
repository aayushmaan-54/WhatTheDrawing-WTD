import { CONFIG } from "@/config";
import { TooManyRequests, redis } from "@/lib";
import rateLimit, { type Options } from "express-rate-limit";
import RedisStore, { type RedisReply } from "rate-limit-redis";

const createLimiter = (windowMs: number, max: number, message: string) => {
  const options: Partial<Options> = {
    windowMs,
    max,
    standardHeaders: "draft-7",
    legacyHeaders: false,
    handler: (_req, _res, next) => {
      next(new TooManyRequests(message));
    },
  };

  if (redis) {
    options.store = new RedisStore({
      sendCommand: async (
        command: string,
        ...args: string[]
      ): Promise<RedisReply> => {
        return (await redis.call(command, ...args)) as RedisReply;
      },
    });
  }

  return rateLimit(options);
};

export const apiLimiter = createLimiter(
  CONFIG.rateLimit.api.windowMs,
  CONFIG.rateLimit.api.maxReq,
  "Too many requests - please try again later",
);

export const authLimiter = createLimiter(
  CONFIG.rateLimit.auth.windowMs,
  CONFIG.rateLimit.auth.maxReq,
  "Too many auth attempts — please try again in 15 minutes",
);
