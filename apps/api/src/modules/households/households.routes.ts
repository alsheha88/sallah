// Packages
import { Router } from "express";
// Schema
import { createHouseholdSchema } from "@sallah/shared";
// Middleware
import { validate } from "../../middleware/validate";
// Controller
import { createHouseholdController } from "./households.controller";

const router = Router();

router.post("/", validate(createHouseholdSchema), createHouseholdController);

export default router;
