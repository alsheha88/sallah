// One place for every query key, so a typo can't silently break a refresh.
export const queryKeys = {
	me: ["me"],
	currentList: ["currentList"],
	catalog: ["catalog"],
} as const;
