import type { RequestHandler } from "express";
import { getCurrentListService } from "./lists.service";
import { getMember } from "../../middleware/requireDevice";

export const getCurrentListController: RequestHandler = async (req, res) => {
	const member = getMember(req);

	const list = await getCurrentListService(member);

	res.status(200).json({ list });
};
