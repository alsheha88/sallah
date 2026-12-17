import type { RequestHandler } from "express";
import {
	addTripItemService,
	cancelTripService,
	deleteTripItemService,
	finishTripService,
	getCurrentTripService,
	getTripHistoryService,
	getTripService,
	markTripItemService,
	startTripService,
	updateTripItemService,
} from "./trips.service";
import { getMember } from "../../middleware/requireDevice";
import {
	addTripItemSchema,
	type AddTripItemData,
	type MarkItemData,
	type StartTripData,
	type UpdateTripItemData,
} from "@machlah/shared";
import { NotFoundError } from "../../errors/AppErrors";

export const getCurrentTripController: RequestHandler = async (req, res) => {
	const member = getMember(req);

	const trip = await getCurrentTripService(member);

	res.status(200).json({ trip });
};

export const addTripItemController: RequestHandler<
	{},
	unknown,
	AddTripItemData
> = async (req, res) => {
	const member = getMember(req);

	const tripItem = await addTripItemService(member, req.body);

	res.status(201).json({ tripItem });
};

export const updateTripItemController: RequestHandler<
	{ itemId: string },
	unknown,
	UpdateTripItemData
> = async (req, res) => {
	const member = getMember(req);
	const itemId = req.params.itemId;

	const tripItem = await updateTripItemService(member, itemId, req.body);

	res.status(200).json({ tripItem });
};
export const deleteTripItemController: RequestHandler<
	{ itemId: string },
	unknown,
	{}
> = async (req, res) => {
	const member = getMember(req);
	const itemId = req.params.itemId;

	await deleteTripItemService(member, itemId);

	res.status(204).send();
};

export const startTripController: RequestHandler<
	{},
	unknown,
	StartTripData
> = async (req, res) => {
	const member = getMember(req);
	await startTripService(member, req.body);
	const trip = await getCurrentTripService(member);

	res.status(201).json({ trip });
};

export const cancelTripController: RequestHandler = async (req, res) => {
	const member = getMember(req);
	await cancelTripService(member);

	res.status(204).send();
};

export const getTripHistoryController: RequestHandler = async (req, res) => {
	const member = getMember(req);
	const trips = await getTripHistoryService(member);

	res.status(200).json({ trips });
};

export const markTripItemController: RequestHandler<
	{ itemId: string },
	unknown,
	MarkItemData
> = async (req, res) => {
	const member = getMember(req);
	const itemId = req.params.itemId;

	const tripItem = await markTripItemService(member, itemId, req.body);

	res.status(200).json({ tripItem });
};

export const finishTripController: RequestHandler = async (req, res) => {
	const member = getMember(req);
	await finishTripService(member);

	res.status(204).send();
};

export const getTripController: RequestHandler<{ tripId: string }> = async (
	req,
	res,
) => {
	const member = getMember(req);
	const trip = await getTripService(member, req.params.tripId);

	res.status(200).json({ trip });
};
