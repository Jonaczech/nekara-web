import { db, isDatabaseConfigured } from "./db";
import { fallbackStatus } from "./fallback-data";
import type { ServerStatus } from "./types";

export interface ServerStatusService {
  getStatus(): Promise<ServerStatus>;
}

class MockServerStatusService implements ServerStatusService {
  async getStatus() {
    return { ...fallbackStatus, checkedAt: new Date() };
  }
}

const service: ServerStatusService = new MockServerStatusService();
const CACHE_TTL_MS = 45_000;

export async function getServerStatus(): Promise<ServerStatus> {
  if (!isDatabaseConfigured)
    return { ...fallbackStatus, checkedAt: new Date() };
  try {
    const cached = await db.serverStatusCache.findUnique({
      where: { id: "default" },
    });
    if (cached && Date.now() - cached.checkedAt.getTime() < CACHE_TTL_MS)
      return cached;

    const status = await service.getStatus();
    await db.serverStatusCache.upsert({
      where: { id: "default" },
      update: status,
      create: { id: "default", ...status },
    });
    return status;
  } catch {
    return { ...fallbackStatus, checkedAt: new Date() };
  }
}

export const serverStatusService = service;
