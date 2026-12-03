import AppText from "@/components/AppText";
import Button from "@/components/Button";
import Chip from "@/components/Chip";
import Logo from "@/components/Logo";
import Screen from "@/components/Screen";
import TextField from "@/components/TextField";
import { apiFetch } from "@/lib/api";
import { saveDeviceKey } from "@/lib/deviceKey";
import { zodResolver } from "@hookform/resolvers/zod";
import {
	type JoinHouseholdData,
	type JoinHouseholdResponse,
	joinHouseholdSchema,
} from "@machlah/shared";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import { useForm, Controller } from "react-hook-form";
import { View } from "react-native";

export default function Join() {
	const router = useRouter();
	const {
		handleSubmit,
		control,
		formState: { errors },
	} = useForm<JoinHouseholdData>({
		resolver: zodResolver(joinHouseholdSchema),
		defaultValues: {
			joinCode: "",
			memberName: "",
		},
	});
	const { mutate, isPending, error } = useMutation({
		mutationFn: (data: JoinHouseholdData) =>
			apiFetch<JoinHouseholdResponse>("/households/join", {
				method: "POST",
				body: data,
			}),
		onSuccess: async (res) => {
			await saveDeviceKey(res.deviceKey);
			router.replace("/home");
		},
	});

	const onSubmit = (data: JoinHouseholdData) => mutate(data);

	return (
		<Screen scroll className="px-6 py-8 justify-center">
			<View className="gap-6">
				<Logo />
				<View className="gap-2">
					<AppText variant="title-l">Join a household</AppText>
					<AppText variant="body-m" className="text-content-secondary">
						Enter the code from the household owner. You only do this once on
						this phone.
					</AppText>
				</View>
				<Controller
					name="joinCode"
					control={control}
					render={({ field }) => (
						<TextField
							label={"Household code"}
							value={field.value}
							autoCapitalize="characters"
							autoCorrect={false}
							maxLength={6}
							onChangeText={field.onChange}
							ref={field.ref}
							onBlur={field.onBlur}
							placeholder="Enter your code here..."
							error={errors.joinCode?.message}
						/>
					)}
				/>

				<Controller
					name="memberName"
					control={control}
					render={({ field }) => (
						<TextField
							value={field.value}
							onChangeText={field.onChange}
							ref={field.ref}
							onBlur={field.onBlur}
							label={"Your name"}
							placeholder="Enter your name"
							error={errors.memberName?.message}
						/>
					)}
				/>
				<View className="gap-2">
					<AppText className="text-content-secondary" variant="label-m">
						Your role
					</AppText>
					<View className="flex-row items-center gap-2">
						<Controller
							name="role"
							control={control}
							render={({ field, fieldState }) => (
								<>
									<Chip
										label={"Helper - Add items"}
										selected={field.value === "HELPER"}
										onPress={() => field.onChange("HELPER")}
									/>
									<Chip
										label={"Driver - Shops"}
										selected={field.value === "SHOPPER"}
										onPress={() => field.onChange("SHOPPER")}
									/>
								</>
							)}
						/>
					</View>
					{errors.role?.message && (
						<AppText className="text-status-danger-fg" variant="caption">
							{errors.role?.message}
						</AppText>
					)}
				</View>
				{error && (
					<AppText className="text-status-danger-fg" variant="caption">
						{error.message}
					</AppText>
				)}
				<Button
					onPress={() => handleSubmit(onSubmit)()}
					label={"Join household"}
					isLoading={isPending}
				/>
				<AppText
					className="text-center text-content-tertiary"
					variant="caption">
					You'll stay signed in on this phone.
				</AppText>
			</View>
		</Screen>
	);
}
