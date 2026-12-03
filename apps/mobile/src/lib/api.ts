import { getDeviceKey } from "./deviceKey";

export class ApiError extends Error {
	constructor(
		message: string,
		readonly status: number,
		public code: string,
		readonly details?: unknown,
	) {
		super(message);

		this.name = "ApiError";
	}
}

const BASE_URL = process.env.EXPO_PUBLIC_API_URL;

export async function apiFetch<T>(
	path: string,
	options: { method?: string; body?: unknown } = {},
): Promise<T> {
	const key = await getDeviceKey();
	const headers: Record<string, string> = {};
	if (!BASE_URL) throw new Error("EXPO_PUBLIC_API_URL is not set");
	if (options.body !== undefined) headers["Content-Type"] = "application/json";
	if (key) headers["Authorization"] = `Bearer ${key}`;
	console.log(BASE_URL + path);
	const res = await fetch(BASE_URL + path, {
		method: options.method,
		body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
		headers: headers,
	});

	const data = await res.json().catch(() => null);
	if (!res.ok)
		throw new ApiError(
			data?.error?.message ?? "Something went wrong",
			res.status,
			data?.error?.code ?? "UNKNOWN",
			data?.error?.details,
		);

	return data as T;
}
