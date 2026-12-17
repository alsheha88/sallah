import { prisma } from "../../lib/prisma";
// Types
import type { CreateHouseholdData, JoinHouseholdData } from "@machlah/shared";
// Helpers
import { generateDeviceKey } from "../../lib/deviceKey";
import { generateJoinCode } from "../../lib/joinCode";
// Constants
import { defaultCatalog } from "../catalog/defaultCatalog";
// Error Handlers
import { ConflictError, NotFoundError } from "../../errors/AppErrors";
import type { CurrentMember } from "../../types/express";

export const createHouseholdService = async (data: CreateHouseholdData) => {
	const deviceKey = generateDeviceKey();
	const joinCode = await findAvailableJoinCode();

	const result = await prisma.$transaction(async (tx) => {
		const household = await tx.household.create({
			data: {
				name: data.householdName,
				joinCode,
			},
		});
		const owner = await tx.member.create({
			data: {
				name: data.ownerName,
				deviceKeyHash: deviceKey.hash,
				role: "OWNER",
				householdId: household.id,
			},
			select: { id: true, name: true, role: true, householdId: true },
		});

		await tx.catalogItem.createMany({
			data: defaultCatalog.map((item) => ({
				name: item.name,
				householdId: household.id,
				category: item.category,
				isDefault: true,
			})),
		});

		return { household, owner, deviceKey: deviceKey.key };
	});

	return result;
};

const findAvailableJoinCode = async () => {
	const attempts = 5;
	for (let i = 0; i < attempts; i++) {
		const joinCode = generateJoinCode();
		const household = await prisma.household.findUnique({
			where: { joinCode },
		});
		if (!household) {
			return joinCode;
		}
	}
	throw new Error("Could not generate a unique join code");
};

export const joinHouseholdService = async (data: JoinHouseholdData) => {
	const household = await prisma.household.findUnique({
		where: { joinCode: data.joinCode },
		select: { id: true, name: true },
	});
	if (!household) throw new NotFoundError("No household found with this code");
	const deviceKey = generateDeviceKey();

	const member = await prisma.member.create({
		data: {
			name: data.memberName,
			householdId: household.id,
			role: data.role,
			deviceKeyHash: deviceKey.hash,
		},
		select: { id: true, name: true, role: true },
	});

	return { household, member, deviceKey: deviceKey.key };
};

export const getMeService = async (member: CurrentMember) => {
	const household = await prisma.household.findUnique({
		where: { id: member.householdId },
		select: {
			id: true,
			name: true,
			// Everyone can see and share the code; only the owner can replace it.
			joinCode: true,
		},
	});
	if (!household)
		throw new NotFoundError("Household with this id doesn't exist");

	return { member, household };
};

export const regenerateJoinCodeService = async (member: CurrentMember) => {
	const joinCode = await findAvailableJoinCode();

	const updatedHousehold = await prisma.household.update({
		where: { id: member.householdId },
		data: {
			joinCode,
		},
		select: { id: true, name: true, joinCode: true },
	});

	return updatedHousehold;
};

// The household's active members, oldest first (the owner always comes first).
export const getMembersService = async (member: CurrentMember) => {
	return await prisma.member.findMany({
		where: { householdId: member.householdId, removedAt: null },
		select: { id: true, name: true, role: true, lastSeenAt: true },
		orderBy: { createdAt: "asc" },
	});
};

// The owner removes someone else. The row is kept (removedAt is set) so their
// name stays on past trips; requireDevice then rejects their device key.
export const removeMemberService = async (
	member: CurrentMember,
	memberId: string,
) => {
	if (memberId === member.id)
		throw new ConflictError("You can't remove yourself");

	const target = await prisma.member.findFirst({
		where: { id: memberId, householdId: member.householdId, removedAt: null },
		select: { id: true },
	});
	if (!target) throw new NotFoundError("Member not found");

	await prisma.member.update({
		where: { id: target.id },
		data: { removedAt: new Date() },
	});
};

// A helper or driver leaves. The owner can't (the route only allows the
// other two roles), otherwise nobody would manage the household.
export const leaveHouseholdService = async (member: CurrentMember) => {
	await prisma.member.update({
		where: { id: member.id },
		data: { removedAt: new Date() },
	});
};
