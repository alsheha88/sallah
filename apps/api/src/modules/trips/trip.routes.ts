import { Router } from "express";
import {
	addTripItemController,
	cancelTripController,
	deleteTripItemController,
	finishTripController,
	getCurrentTripController,
	getTripHistoryController,
	markTripItemController,
	startTripController,
	updateTripItemController,
} from "./trips.controller";
import { requireDevice } from "../../middleware/requireDevice";
import { requireRole } from "../../middleware/requireRole";
import { validate } from "../../middleware/validate";
import {
	addTripItemSchema,
	markItemSchema,
	startTripSchema,
	updateTripItemSchema,
} from "@machlah/shared";

const router = Router();

router.get("/current", requireDevice, getCurrentTripController);
router.get("/history", requireDevice, getTripHistoryController);
router.post(
	"/",
	requireDevice,
	requireRole("OWNER", "HELPER"),
	validate(startTripSchema),
	startTripController,
);
router.post(
	"/current/items",
	requireDevice,
	requireRole("OWNER", "HELPER"),
	validate(addTripItemSchema),
	addTripItemController,
);
router.patch(
	"/current/items/:itemId",
	requireDevice,
	requireRole("OWNER", "HELPER"),
	validate(updateTripItemSchema),
	updateTripItemController,
);
router.patch(
	"/current/items/:itemId/status",
	requireDevice,
	requireRole("SHOPPER"),
	validate(markItemSchema),
	markTripItemController,
);
router.post(
	"/current/finish",
	requireDevice,
	requireRole("SHOPPER", "OWNER"),
	finishTripController,
);
router.delete(
	"/current",
	requireDevice,
	requireRole("OWNER", "HELPER"),
	cancelTripController,
);
router.delete(
	"/current/items/:itemId",
	requireDevice,
	requireRole("OWNER", "HELPER"),
	deleteTripItemController,
);
export default router;
