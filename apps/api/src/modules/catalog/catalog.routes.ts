import { Router } from "express";
import { getCatalogController } from "./catalog.controller";
import { requireDevice } from "../../middleware/requireDevice";

const router = Router();

router.get("/", requireDevice, getCatalogController);

export default router;
