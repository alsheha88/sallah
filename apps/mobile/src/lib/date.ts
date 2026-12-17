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

// "seen just now" / "seen 5 min ago" / "seen 2 h ago" / "seen yesterday" / "seen Sat 5 Dec"
export const formatSeen = (iso: string) => {
	const minutes = Math.floor((Date.now() - new Date(iso).getTime()) / 60000);
	if (minutes < 1) return "seen just now";
	if (minutes < 60) return `seen ${minutes} min ago`;
	if (isToday(iso)) return `seen ${Math.floor(minutes / 60)} h ago`;
	const yesterday = new Date();
	yesterday.setDate(yesterday.getDate() - 1);
	if (new Date(iso).toDateString() === yesterday.toDateString())
		return "seen yesterday";
	return `seen ${formatDay(iso)}`;
};
