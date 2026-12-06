export const formatDay = (iso: string) => {
	return new Intl.DateTimeFormat("en-GB", {
		weekday: "short",
		day: "numeric",
		month: "short",
	}).format(new Date(iso));
};

export const formatTime = (iso: string) => {
	return new Intl.DateTimeFormat("en-GB", {
		timeStyle: "short",
	}).format(new Date(iso));
};

export const formatDayTime = (iso: string) => {
	const day = formatDay(iso);
	const time = formatTime(iso);
	return `${day} · ${time}`;
};

export const isToday = (iso: string) => {
	const now = new Date().toDateString();
	const date = new Date(iso).toDateString();

	return now === date;
};
