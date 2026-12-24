
import type { ErrorRequestHandler } from "express";
import { env } from "../config/env.js";
import { ApiError } from "../common/api-error.js";

const errorMiddleware: ErrorRequestHandler = (
    error,
    _req,
    res,
    _next,
) => {
    const isApiError = error instanceof ApiError;

    const statusCode = isApiError
        ? error.statusCode
        : 500;

    const message =
        isApiError || env.NODE_ENV !== "production"
            ? error.message
            : "Internal server error.";

    // Log unexpected errors for debugging.
    if (statusCode >= 500) {
        console.error("Server error:", error);
    }

    res.status(statusCode).json({
        success: false,
        message,
    });
};

export default errorMiddleware;
