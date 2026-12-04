import type { RequestHandler } from "express";
import { addListItemService, getCurrentListService } from "./lists.service";
import { getMember } from "../../middleware/requireDevice";
import { addListItemSchema, type AddListItemData } from "@machlah/shared";
import { NotFoundError } from "../../errors/AppErrors";

export const getCurrentListController: RequestHandler = async (req, res) => {
	const member = getMember(req);

	const list = await getCurrentListService(member);

	res.status(200).json({ list });
};

export const addListItemController: RequestHandler<
	{},
	unknown,
	AddListItemData
> = async (req, res) => {
	const member = getMember(req);

	const listItem = await addListItemService(member, req.body);

	res.status(201).json({ listItem });
};
