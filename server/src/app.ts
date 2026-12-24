
import express, { type Express } from "express";
import cors from "cors";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";

import { env } from "./config/env.js";
import apiV1Routes from "./routes/v1/index.js";

import notFoundMiddleware from "./middleware/not-found.middleware.js";
import errorMiddleware from "./middleware/error.middleware.js";

const app: Express = express();

// Disable the Express identification response header.
app.disable("x-powered-by");

// Add security-related HTTP headers.
app.use(helmet());

// Configure frontend access.
app.use(
  cors({
    origin: env.CLIENT_URL,
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

// Parse incoming JSON request bodies.
app.use(express.json({ limit: "1mb" }));

// Limit repeated API requests.
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many requests. Please try again later.",
  },
});

// Apply rate limiting to API routes.
app.use("/api", apiLimiter);

// Register API version 1.
app.use("/api/v1", apiV1Routes);

// Handle requests to undefined routes.
app.use(notFoundMiddleware);

// Handle application errors.
app.use(errorMiddleware);

export default app;
