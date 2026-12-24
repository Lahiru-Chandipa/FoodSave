
import express from "express";
import { describe, expect, it, vi } from "vitest";
import request from "supertest";

import app from "../src/app.js";
import errorMiddleware from "../src/middleware/error.middleware.js";

describe("Error handling", () => {
  it("should return 404 for an unknown route", async () => {
    const response = await request(app).get(
      "/api/v1/this-route-does-not-exist",
    );

    expect(response.status).toBe(404);
    expect(response.body).toMatchObject({
      success: false,
      message: "Route not found: GET /api/v1/this-route-does-not-exist",
    });
  });

  it("should return 404 for an unknown API version", async () => {
    const response = await request(app).get("/api/v2/health");

    expect(response.status).toBe(404);
    expect(response.body.success).toBe(false);
  });

  it("should return 400 for malformed JSON", async () => {
    const response = await request(app)
      .post("/api/v1/health")
      .set("Content-Type", "application/json")
      .send('{"name": "FoodSave"');

    expect(response.status).toBe(400);
    expect(response.body).toMatchObject({
      success: false,
      message: "Invalid JSON payload.",
    });
  });

  it("should return 500 for an unexpected server error", async () => {
    const testApp = express();

    testApp.get("/test-error", (_req, _res, next) => {
      next(new Error("Unexpected database failure"));
    });

    testApp.use(errorMiddleware);

    const response = await request(testApp).get("/test-error");

    expect(response.status).toBe(500);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toBeDefined();
  });

  it("should hide internal error messages in production", async () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.resetModules();

    try {
      const { default: productionErrorMiddleware } = await import(
        "../src/middleware/error.middleware.js"
      );

      const testApp = express();

      testApp.get("/test-production-error", (_req, _res, next) => {
        next(
          new Error("Sensitive database connection details"),
        );
      });

      testApp.use(productionErrorMiddleware);

      const response = await request(testApp).get(
        "/test-production-error",
      );

      expect(response.status).toBe(500);
      expect(response.body).toEqual({
        success: false,
        message: "Internal server error.",
      });

      expect(response.body.message).not.toContain(
        "Sensitive database connection details",
      );
    } finally {
      vi.unstubAllEnvs();
      vi.resetModules();
    }
  });
});
