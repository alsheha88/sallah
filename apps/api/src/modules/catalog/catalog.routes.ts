import { Router } from "express";
import {
	createCatalogItemController,
	getCatalogController,
	getUsualCatalogItemsController,
	updateCatalogItemController,
} from "./catalog.controller";
import { requireDevice } from "../../middleware/requireDevice";
import { requireRole } from "../../middleware/requireRole";
import { validate } from "../../middleware/validate";
import {
	createCatalogItemSchema,
	updateCatalogItemSchema,
} from "@machlah/shared";

const router = Router();

router.get("/", requireDevice, getCatalogController);
router.post(
	"/",
	requireDevice,
	requireRole("OWNER", "HELPER"),
	validate(createCatalogItemSchema),
	createCatalogItemController,
);
router.get("/usual", requireDevice, getUsualCatalogItemsController);
router.patch(
	"/:itemId",
	requireDevice,
	requireRole("OWNER", "HELPER"),
	validate(updateCatalogItemSchema),
	updateCatalogItemController,
);
export default router;
