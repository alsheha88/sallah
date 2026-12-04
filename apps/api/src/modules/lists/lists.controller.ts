import type { RequestHandler } from "express";
import {
	addListItemService,
	deleteListItemService,
	getCurrentListService,
	updateListItemService,
} from "./lists.service";
import { getMember } from "../../middleware/requireDevice";
import {
	addListItemSchema,
	type AddListItemData,
	type UpdateListItemData,
} from "@machlah/shared";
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

export const updateListItemController: RequestHandler<
	{ itemId: string },
	unknown,
	UpdateListItemData
> = async (req, res) => {
	const member = getMember(req);
	const itemId = req.params.itemId;

	const listItem = await updateListItemService(member, itemId, req.body);

	res.status(200).json({ listItem });
};
export const deleteListItemController: RequestHandler<
	{ itemId: string },
	unknown,
	{}
> = async (req, res) => {
	const member = getMember(req);
	const itemId = req.params.itemId;

	await deleteListItemService(member, itemId);

	res.status(204).send();
};
