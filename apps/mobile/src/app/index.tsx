import { Text, View, StyleSheet } from "react-native";
import { userSchema } from "@sallah/shared";

const userData = {
	name: "Abdulaziz",
	email: "test@test.com",
};
export default function Index() {
	const user = userSchema.safeParse(userData);

	return (
		<View style={styles.container}>
			<Text>Name: {user.data?.name}</Text>
			<Text>Email: {user.data?.email}</Text>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		alignItems: "center",
		justifyContent: "center",
	},
});
