import AppText from "@/components/AppText";
import Button from "@/components/Button";
import Logo from "@/components/Logo";
import Screen from "@/components/Screen";
import TextField from "@/components/TextField";
import { View } from "react-native";
import { useForm, Controller } from "react-hook-form";
import { createHouseholdSchema, CreateHouseholdData } from "@machlah/shared";
import { zodResolver } from "@hookform/resolvers/zod";

export default function Create() {
	const {
		handleSubmit,
		control,
		formState: { errors },
	} = useForm<CreateHouseholdData>({
		resolver: zodResolver(createHouseholdSchema),
	});
	const onSubmit = (data: CreateHouseholdData) => console.log(data);
	return (
		<Screen scroll className="px-6 py-8 justify-center">
			<View className="gap-6">
				<Logo />
				<View className="gap-2">
					<AppText variant="title-l">Create your household</AppText>
					<AppText variant="body-m" className="text-content-secondary">
						You'll get a code to share with your helper and driver.
					</AppText>
				</View>
				<Controller
					name={"householdName"}
					control={control}
					render={({ field }) => (
						<TextField
							value={field.value}
							onChangeText={field.onChange}
							label={"Household name"}
							error={errors.householdName?.message}
							ref={field.ref}
							onBlur={field.onBlur}
						/>
					)}
				/>
				<Controller
					name={"ownerName"}
					control={control}
					render={({ field }) => (
						<TextField
							value={field.value}
							onChangeText={field.onChange}
							label={"Your name"}
							error={errors.ownerName?.message}
							ref={field.ref}
							onBlur={field.onBlur}
						/>
					)}
				/>
				<Button
					label={"Create household"}
					onPress={() => handleSubmit(onSubmit)}
				/>
				<AppText
					className="text-center text-content-tertiary"
					variant="caption">
					You'll be the owner. You can change roles later.
				</AppText>
			</View>
		</Screen>
	);
}
