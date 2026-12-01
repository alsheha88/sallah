import { prisma } from "../../lib/prisma";
// Types
import type { CreateHouseholdData } from "@sallah/shared";
// Helpers
import { generateDeviceKey } from "../../lib/deviceKey";
import { generateJoinCode } from "../../lib/joinCode";
// Constants
import { defaultCatalog } from "../catalog/defaultCatalog";

export const createHouseholdService = async (data: CreateHouseholdData) => {
	const deviceKey = generateDeviceKey();
    const joinCode = await findAvailableJoinCode()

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
