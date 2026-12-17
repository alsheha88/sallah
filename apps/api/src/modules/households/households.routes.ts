// Packages
import { Router } from "express";
// Schema
import { createHouseholdSchema, joinHouseholdSchema } from "@machlah/shared";
// Middleware
import { validate } from "../../middleware/validate";
import { requireDevice } from "../../middleware/requireDevice";
// Controller
import {
	createHouseholdController,
	joinHouseholdController,
	meController,
	regenerateJoinCodeController,
	getMembersController,
	removeMemberController,
	leaveHouseholdController,
} from "./households.controller";
import { requireRole } from "../../middleware/requireRole";
import { joinLimiter } from "../../middleware/rateLimit";

const router = Router();

router.post("/", validate(createHouseholdSchema), createHouseholdController);
router.post(
	"/join",
	joinLimiter,
	validate(joinHouseholdSchema),
	joinHouseholdController,
);
router.post(
	"/join-code",
	requireDevice,
	requireRole("OWNER"),
	regenerateJoinCodeController,
);
router.get("/me", requireDevice, meController);
router.get("/members", requireDevice, getMembersController);
router.delete(
	"/members/:memberId",
	requireDevice,
	requireRole("OWNER"),
	removeMemberController,
);
router.post(
	"/leave",
	requireDevice,
	requireRole("HELPER", "SHOPPER"),
	leaveHouseholdController,
);
export default router;
