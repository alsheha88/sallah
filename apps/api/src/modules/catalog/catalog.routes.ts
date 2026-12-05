import { Router } from "express";
import {
	createCatalogItemController,
	getCatalogController,
} from "./catalog.controller";
import { requireDevice } from "../../middleware/requireDevice";
import { requireRole } from "../../middleware/requireRole";
import { validate } from "../../middleware/validate";
import { createCatalogItemSchema } from "@machlah/shared";

const router = Router();

router.get("/", requireDevice, getCatalogController);
router.post(
	"/",
	requireDevice,
	requireRole("OWNER", "HELPER"),
	validate(createCatalogItemSchema),
	createCatalogItemController,
);

export default router;
