
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import request from "supertest";

const { mockConnection, mockPing } = vi.hoisted(() => ({
  mockConnection: {
    readyState: 0,
    db: undefined as
      | { admin: () => { ping: () => Promise<unknown> } }
      | undefined,
  },
  mockPing: vi.fn(),
}));

vi.mock("mongoose", () => ({
  default: {
    connection: mockConnection,
  },
}));

import app from "../src/app.js";

describe("GET /api/v1/health", () => {
  beforeEach(() => {
    mockConnection.readyState = 1;
    mockConnection.db = {
      admin: () => ({
        ping: mockPing,
      }),
    };

    mockPing.mockResolvedValue({ ok: 1 });
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it("should return 200 when MongoDB is healthy", async () => {
    const response = await request(app).get("/api/v1/health");

    expect(response.status).toBe(200);
    expect(response.body).toMatchObject({
      success: true,
      status: "healthy",
      services: {
        api: "healthy",
        database: "connected",
      },
    });

    expect(response.body.timestamp).toBeDefined();
    expect(mockPing).toHaveBeenCalledOnce();
  });

  it("should return 503 when MongoDB is disconnected", async () => {
    mockConnection.readyState = 0;

    const response = await request(app).get("/api/v1/health");

    expect(response.status).toBe(503);
    expect(response.body).toMatchObject({
      success: false,
      status: "unavailable",
      services: {
        api: "healthy",
        database: "disconnected",
      },
    });

    expect(mockPing).not.toHaveBeenCalled();
  });

  it("should return 503 when MongoDB ping fails", async () => {
    mockPing.mockRejectedValue(new Error("MongoDB ping failed"));

    const response = await request(app).get("/api/v1/health");

    expect(response.status).toBe(503);
    expect(response.body).toMatchObject({
      success: false,
      status: "unavailable",
      services: {
        api: "healthy",
        database: "disconnected",
      },
    });
  });

  it("should return 503 when MongoDB ping times out", async () => {
    mockPing.mockImplementation(
      () => new Promise(() => {}),
    );

    const response = await request(app).get("/api/v1/health");

    expect(response.status).toBe(503);
    expect(response.body).toMatchObject({
      success: false,
      status: "unavailable",
      services: {
        api: "healthy",
        database: "disconnected",
      },
    });
  });
});
