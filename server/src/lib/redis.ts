import { CONFIG } from "@/config";
import Redis from "ioredis";

export const redis = new Redis(CONFIG.server.redisUrl);
