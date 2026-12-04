import { Router } from "express";
import {
	addListItemController,
	getCurrentListController,
	updateListItemController,
} from "./lists.controller";
import { requireDevice } from "../../middleware/requireDevice";
import { requireRole } from "../../middleware/requireRole";
import { validate } from "../../middleware/validate";
import { addListItemSchema, updateListItemSchema } from "@machlah/shared";

const router = Router();

router.get("/current", requireDevice, getCurrentListController);
router.post(
	"/current/items",
	requireDevice,
	requireRole("OWNER", "HELPER"),
	validate(addListItemSchema),
	addListItemController,
);
router.patch(
	"/current/items/:itemId",
	requireDevice,
	requireRole("OWNER", "HELPER"),
	validate(updateListItemSchema),
	updateListItemController,
);

export default router;
