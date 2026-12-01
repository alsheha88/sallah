import { randomBytes, createHash } from "node:crypto";

export const generateDeviceKey = () => {
	const key = randomBytes(32).toString("base64url");
	const hash = hashDeviceKey(key);

	return { key, hash };
};

export const hashDeviceKey = (key: string) => {
	return createHash("sha256").update(key).digest("hex");
};
