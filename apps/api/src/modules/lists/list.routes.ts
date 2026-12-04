import { Router } from "express";
import {
	addListItemController,
	getCurrentListController,
} from "./lists.controller";
import { requireDevice } from "../../middleware/requireDevice";
import { requireRole } from "../../middleware/requireRole";
import { validate } from "../../middleware/validate";
import { addListItemSchema } from "@machlah/shared";

const router = Router();

router.get("/current", requireDevice, getCurrentListController);
router.post(
	"/current/items",
	requireDevice,
	requireRole("OWNER", "HELPER"),
	validate(addListItemSchema),
	addListItemController,
);

export default router;
