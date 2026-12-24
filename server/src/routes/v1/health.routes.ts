
import { Router } from "express";
import mongoose from "mongoose";

const router: ReturnType<typeof Router> = Router();

// GET /api/v1/health
router.get("/health", async (_req, res) => {
    let databaseConnected = false;

    try {
        const database = mongoose.connection.db;

        if (!database || mongoose.connection.readyState !== 1) {
            throw new Error("MongoDB is not connected.");
        }

        await database.admin().ping();
        databaseConnected = true;
    } catch {
        databaseConnected = false;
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
