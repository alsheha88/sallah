import { randomInt, randomBytes, createHash } from "node:crypto";

export const generateJoinCode = () => {
	const alphabet = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
	let result = "";

	for (let i = 0; i < 6; i++) {
		const n = randomInt(0, alphabet.length);
		result += alphabet.charAt(n);
	}
	return result;
};
