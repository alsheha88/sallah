import { CurrentTrip } from "@machlah/shared";
import { formatDay, formatTime, isToday } from "./date";

export const startedLine = (trip: CurrentTrip) => {
	const started = isToday(trip.createdAt)
		? `Started today at ${formatTime(trip.createdAt)}`
		: `Started ${formatDay(trip.createdAt)} at ${formatTime(trip.createdAt)}`;
	const startedBy = trip.createdBy ? ` by ${trip.createdBy.name}` : "";

	return `${started}${startedBy}`;
};
