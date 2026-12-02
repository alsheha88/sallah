import AppText from "@/components/AppText";
import Button from "@/components/Button";
import { Text, View } from "react-native";


export default function Index() {
	return (
		<View className="flex-1 flex flex-col gap-2 bg-app items-center justify-center">
			<Button label={"Click me"} variant="danger" size="medium"></Button>
			<Button label={"Click me"} variant="primary" disabled></Button>
			<Button label={"Click me"} variant="secondary" isLoading></Button>
			<Button label={"Click me"} variant="ghost" ></Button>
		</View>
	);
}
