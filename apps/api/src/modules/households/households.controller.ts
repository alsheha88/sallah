// Schema
import { type CreateHouseholdData } from "@sallah/shared";
// Types
import type { RequestHandler } from "express";
// Services
import { createHouseholdService } from "./households.service";

export const createHouseholdController: RequestHandler<
	{},
	unknown,
	CreateHouseholdData
> = async (req, res) => {
	const result = await createHouseholdService(req.body);

	res.status(201).json(result);
};
