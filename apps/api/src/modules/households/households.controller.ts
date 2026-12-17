// Schema
import {
	type CreateHouseholdData,
	type JoinHouseholdData,
} from "@machlah/shared";
// Types
import type { RequestHandler } from "express";
// Services
import {
	createHouseholdService,
	getMeService,
	joinHouseholdService,
	regenerateJoinCodeService,
	getMembersService,
	removeMemberService,
	leaveHouseholdService,
} from "./households.service";
import { getMember } from "../../middleware/requireDevice";

export const createHouseholdController: RequestHandler<
	{},
	unknown,
	CreateHouseholdData
> = async (req, res) => {
	const result = await createHouseholdService(req.body);

	res.status(201).json(result);
};
export const joinHouseholdController: RequestHandler<
	{},
	unknown,
	JoinHouseholdData
> = async (req, res) => {
	const result = await joinHouseholdService(req.body);

	res.status(201).json(result);
};

export const meController: RequestHandler = async (req, res) => {
	const member = getMember(req);
	const result = await getMeService(member);

	res.status(200).json(result);
};

export const regenerateJoinCodeController: RequestHandler = async (
	req,
	res,
) => {
	const member = getMember(req);
	const result = await regenerateJoinCodeService(member);

	res.status(200).json(result);
};

export const getMembersController: RequestHandler = async (req, res) => {
	const member = getMember(req);
	const members = await getMembersService(member);

	res.status(200).json({ members });
};

export const removeMemberController: RequestHandler<{ memberId: string }> =
	async (req, res) => {
		const member = getMember(req);
		await removeMemberService(member, req.params.memberId);

		res.status(204).send();
	};

export const leaveHouseholdController: RequestHandler = async (req, res) => {
	const member = getMember(req);
	await leaveHouseholdService(member);

	res.status(204).send();
};
