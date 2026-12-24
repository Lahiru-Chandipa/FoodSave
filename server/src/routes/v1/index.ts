import { Router } from "express";
import healthRoutes from "./health.routes.js";

const router: ReturnType<typeof Router> = Router();

// Register health-check routes.
router.use(healthRoutes);

export default router;