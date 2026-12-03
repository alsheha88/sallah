import type { RequestHandler } from "express";
import { getMember } from "../../middleware/requireDevice";
import { getCatalogService } from "./catalog.service";

export const getCatalogController: RequestHandler = async (req, res) => {
	const member = getMember(req);

	const items = await getCatalogService(member);

	res.status(200).json({ items });
};
