import type { RequestHandler } from "express";
import { getMember } from "../../middleware/requireDevice";
import { createCatalogItemService, getCatalogService } from "./catalog.service";
import type { CreateCatalogItemData } from "@machlah/shared";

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
