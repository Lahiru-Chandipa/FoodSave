
import dotenv from "dotenv";
import { z } from "zod";

// Load environment variables from the backend .env file.
dotenv.config();

const emptyToUndefined = (value: unknown) => {
  if (typeof value === "string" && value.trim() === "") {
    return undefined;
  }

  return value;
};

const optionalString = z.preprocess(
  emptyToUndefined,
  z.string().trim().min(1).optional(),
);

const envSchema = z
  .object({
    NODE_ENV: z
      .enum(["development", "production", "test"])
      .default("development"),

    PORT: z.coerce.number().int().min(1).max(65535).default(3000),

    CLIENT_URL: z.url().default("http://localhost:5173"),

    MONGODB_URI: optionalString,

    JWT_SECRET: z.preprocess(
      emptyToUndefined,
      z
        .string()
        .min(32, "JWT_SECRET must contain at least 32 characters")
        .optional(),
    ),
  })
  .superRefine((config, ctx) => {
    if (config.NODE_ENV === "production") {
      if (!process.env.PORT?.trim()) {
        ctx.addIssue({
          code: "custom",
          path: ["PORT"],
          message: "PORT is required in production.",
        });
      }

      if (!process.env.CLIENT_URL?.trim()) {
        ctx.addIssue({
          code: "custom",
          path: ["CLIENT_URL"],
          message: "CLIENT_URL is required in production.",
        });
      }

      if (!config.MONGODB_URI) {
        ctx.addIssue({
          code: "custom",
          path: ["MONGODB_URI"],
          message: "MONGODB_URI is required in production.",
        });
      }
    }
  });

const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
  const errorDetails = parsedEnv.error.issues
    .map((issue) => {
      const field = issue.path.join(".");
      return `- ${field}: ${issue.message}`;
    })
    .join("\n");

  throw new Error(
    `Invalid environment configuration:\n${errorDetails}`,
  );
}

export const env = parsedEnv.data;
