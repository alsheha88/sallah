import { Router } from "express";
import { getCurrentListController } from "./lists.controller";
import { requireDevice } from "../../middleware/requireDevice";

const router = Router();

router.get("/current", requireDevice, getCurrentListController);

export default router;
