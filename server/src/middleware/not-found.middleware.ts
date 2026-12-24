
import type { RequestHandler } from "express";
import { ApiError } from "../common/api-error.js";

const notFoundMiddleware: RequestHandler = (req, _res, next) => {
    next(
        new ApiError(
            404,
            `Route not found: ${req.method} ${req.originalUrl}`,
        ),
    );
};

export default notFoundMiddleware;
