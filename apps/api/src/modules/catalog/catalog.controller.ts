import type { RequestHandler } from "express";
import { getMember } from "../../middleware/requireDevice";
import {
	createCatalogItemService,
	getCatalogService,
	getUsualCatalogItemsService,
	updateCatalogItemService,
} from "./catalog.service";
import type {
	CreateCatalogItemData,
	UpdateCatalogItemData,
} from "@machlah/shared";

export const getCatalogController: RequestHandler = async (req, res) => {
	const member = getMember(req);

	const items = await getCatalogService(member);

	res.status(200).json({ items });
};

export const createCatalogItemController: RequestHandler<
	{},
	unknown,
	CreateCatalogItemData
> = async (req, res) => {
	const member = getMember(req);
	const catalogItem = await createCatalogItemService(member, req.body);

	res.status(201).json({ catalogItem });
};

export const updateCatalogItemController: RequestHandler<
	{ itemId: string },
	unknown,
	UpdateCatalogItemData
> = async (req, res) => {
	const member = getMember(req);
	const itemId = req.params.itemId;

	const catalogItem = await updateCatalogItemService(member, itemId, req.body);

	res.status(200).json({ catalogItem });
};

export const getUsualCatalogItemsController: RequestHandler = async (
	req,
	res,
) => {
	const member = getMember(req);
	const items = await getUsualCatalogItemsService(member);

	res.status(200).json({ items });
};
