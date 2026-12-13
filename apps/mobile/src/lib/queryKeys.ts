// One place for every query key, so a typo can't silently break a refresh.
export const queryKeys = {
	me: ["me"],
	currentTrip: ["currentTrip"],
	catalog: ["catalog"],
	tripHistory: ["tripHistory"],
	usual: ["usual"]
} as const;
