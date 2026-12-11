import AppText from "@/components/AppText";
import FinishTripForm from "@/components/FinishTripForm";
import Screen from "@/components/Screen";

export default function Finish() {
	return (
		<Screen edges={["bottom"]} scroll >
			<FinishTripForm />
		</Screen>
	);
}
