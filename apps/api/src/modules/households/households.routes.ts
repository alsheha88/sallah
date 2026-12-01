// Packages
import { Router } from "express";
// Schema
import { createHouseholdSchema, joinHouseholdSchema } from "@sallah/shared";
// Middleware
import { validate } from "../../middleware/validate";
import { requireDevice } from "../../middleware/requireDevice";
// Controller
import {
	createHouseholdController,
	joinHouseholdController,
	meController,
} from "./households.controller";

const router = Router();

router.post("/", validate(createHouseholdSchema), createHouseholdController);
router.post("/join", validate(joinHouseholdSchema), joinHouseholdController);
router.get("/me", requireDevice, meController)
export default router;
