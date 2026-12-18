
import express, { type Express } from "express";

const app: Express = express();

// Parse incoming JSON request bodies.
app.use(express.json());

// Basic health-check route.
app.get("/api/v1/health", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "FoodSave API is running.",
    timestamp: new Date().toISOString()
  });
});

export default app;
