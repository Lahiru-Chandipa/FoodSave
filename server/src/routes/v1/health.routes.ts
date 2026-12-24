
import { Router } from "express";
import mongoose from "mongoose";

const router: ReturnType<typeof Router> = Router();

const HEALTH_CHECK_TIMEOUT_MS = 5000;

// GET /api/v1/health
router.get("/health", async (_req, res) => {
  let databaseConnected = false;
  let timeoutId: ReturnType<typeof setTimeout> | undefined;

  try {
    const database = mongoose.connection.db;

    if (!database || mongoose.connection.readyState !== 1) {
      throw new Error("MongoDB is not connected.");
    }

    const ping = database.admin().ping();

    const timeout = new Promise<never>((_, reject) => {
      timeoutId = setTimeout(() => {
        reject(new Error("MongoDB health check timed out."));
      }, HEALTH_CHECK_TIMEOUT_MS);
    });

    await Promise.race([ping, timeout]);

    databaseConnected = true;
  } catch {
    databaseConnected = false;
  } finally {
    if (timeoutId) {
      clearTimeout(timeoutId);
    }
  }

  const status = databaseConnected ? "healthy" : "unavailable";

  res.status(databaseConnected ? 200 : 503).json({
    success: databaseConnected,
    status,
    services: {
      api: "healthy",
      database: databaseConnected ? "connected" : "disconnected",
    },
    timestamp: new Date().toISOString(),
  });
});

export default router;
