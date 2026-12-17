import { useState } from "react";
import {
	Alert,
	Pressable,
	RefreshControl,
	ScrollView,
	Share,
	Switch,
	View,
} from "react-native";
import { useRouter } from "expo-router";
import * as Clipboard from "expo-clipboard";
import { Check, Copy } from "lucide-react-native";
import AppText from "@/components/AppText";
import Button from "@/components/Button";
import MemberRow from "@/components/MemberRow";
import Screen from "@/components/Screen";
import SectionHeader from "@/components/SectionHeader";
import TopBar from "@/components/TopBar";
import TripRow from "@/components/TripRow";
import { useLeaveHousehold } from "@/hooks/useLeaveHousehold";
import { useMe } from "@/hooks/useMe";
import { useMembers } from "@/hooks/useMembers";
import { useRegenerateCode } from "@/hooks/useRegenerateCode";
import { useRemoveMember } from "@/hooks/useRemoveMember";
import { useTripHistory } from "@/hooks/useTripHistory";
import { useTheme } from "@/theme/ThemeProvider";
import { useToken } from "@/theme/useToken";

export default function Home() {
	const router = useRouter();
	const { scheme, setTheme } = useTheme();
	const brand = useToken("--brand-primary");
	const [isPulling, setIsPulling] = useState(false);
	const [copied, setCopied] = useState(false);
	const iconColor = useToken("--text-primary");

	const { data: me, refetch: refetchMe } = useMe();
	const { data: membersData, refetch: refetchMembers } = useMembers();
	const { data: history, refetch: refetchHistory } = useTripHistory();
	const { mutate: regenerateCode, isPending: isRegenerating } =
		useRegenerateCode();
	const { mutate: removeMember } = useRemoveMember();
	const { mutate: leave, isPending: isLeaving, error: leaveError } =
		useLeaveHousehold();

	const members = membersData?.members ?? [];
	const trips = history?.trips ?? [];
	const isOwner = me?.member.role === "OWNER";
	const joinCode = me?.household.joinCode;

	const onRefresh = async () => {
		setIsPulling(true);
		await Promise.all([refetchMe(), refetchMembers(), refetchHistory()]);
		setIsPulling(false);
	};

	const shareCode = () => {
		if (!joinCode) return;
		Share.share({
			message: `Join our household on Machlah using this code ${joinCode}`,
		});
	};

	const copyCode = async () => {
		if (!joinCode) return;
		await Clipboard.setStringAsync(joinCode);
		setCopied(true);
		setTimeout(() => setCopied(false), 2000);
	};

	const confirmNewCode = () =>
		Alert.alert(
			"Make a new code?",
			"The current code stops working. People who already joined stay in.",
			[
				{ text: "Cancel", style: "cancel" },
				{ text: "Make new code", onPress: () => regenerateCode() },
			],
		);

	const confirmRemove = (id: string, name: string) =>
		Alert.alert(
			`Remove ${name}?`,
			"Their phone loses access to this household. Past trips keep their name.",
			[
				{ text: "Cancel", style: "cancel" },
				{
					text: "Remove",
					style: "destructive",
					onPress: () => removeMember(id),
				},
			],
		);

	const confirmLeave = () =>
		Alert.alert(
			"Leave this household?",
			"This phone loses access. You'd need the code to join again.",
			[
				{ text: "Cancel", style: "cancel" },
				{
					text: "Leave",
					style: "destructive",
					onPress: () =>
						leave(undefined, {
							onSuccess: () => router.replace("/welcome"),
						}),
				},
			],
		);

	const peopleCount =
		members.length === 1 ? "1 person" : `${members.length} people`;

	return (
		<Screen edges={["top"]}>
			<TopBar
				title="Home"
				subtitle={me ? `${me.household.name} · ${peopleCount}` : undefined}
			/>
			<ScrollView
				contentContainerClassName="pb-8"
				refreshControl={
					<RefreshControl refreshing={isPulling} onRefresh={onRefresh} />
				}>
				{/* People */}
				<SectionHeader title="People" detail={`${members.length}`} />
				<View className="gap-0.5">
					{members.map((member) => {
						const isYou = member.id === me?.member.id;
						return (
							<MemberRow
								key={member.id}
								member={member}
								isYou={isYou}
								onRemove={
									isOwner && !isYou
										? () => confirmRemove(member.id, member.name)
										: undefined
								}
							/>
						);
					})}
				</View>

				{/* Household code */}
				<View className="mx-4 my-4 p-4 gap-3 rounded-2xl bg-surface border border-line-subtle">
					<AppText variant="title-s" className="text-content-primary">
						Household code
					</AppText>
					<AppText variant="body-s" className="text-content-secondary">
						{isOwner
							? "Anyone with this code can join. Make a new code to stop the old one from working."
							: "Anyone with this code can join. Only the owner can make a new code."}
					</AppText>
					<View className="flex-row items-center gap-2">
						<View className="flex-1 items-center justify-center py-3 rounded-xl bg-sunken">
							<AppText
								variant="title-l"
								className="text-content-primary tracking-widest"
								selectable>
								{joinCode ?? "——"}
							</AppText>
						</View>
						<Pressable
							onPress={copyCode}
							disabled={!joinCode}
							className="w-12 h-12 items-center justify-center rounded-xl border border-line-default bg-surface active:bg-hover"
							accessibilityRole="button"
							accessibilityLabel={copied ? "Code copied" : "Copy code"}>
							{copied ? (
								<Check color={iconColor} size={20} />
							) : (
								<Copy color={iconColor} size={20} />
							)}
						</Pressable>
					</View>
					<Button
						label="Share code"
						onPress={shareCode}
						disabled={!joinCode}
					/>
					{isOwner && (
						<Button
							label="Make a new code"
							variant="ghost"
							size="medium"
							onPress={confirmNewCode}
							isLoading={isRegenerating}
						/>
					)}
				</View>

				{/* Past trips */}
				{trips.length > 0 && (
					<>
						<SectionHeader
							title="Past trips"
							detail={trips.length === 1 ? "1 trip" : `${trips.length} trips`}
						/>
						{trips.map((trip) => (
							<TripRow
								key={trip.id}
								trip={trip}
								onPress={() => router.push(`/home/trips/${trip.id}`)}
							/>
						))}
					</>
				)}

				{/* Settings */}
				<SectionHeader title="Settings" detail="" />
				<View className="flex-row items-center gap-3 mx-4 px-4 py-3 rounded-2xl bg-surface">
					<View className="flex-1 gap-0.5">
						<AppText variant="label-l" className="text-content-primary">
							Dark theme
						</AppText>
						<AppText variant="body-s" className="text-content-secondary">
							Easier on the eyes at night.
						</AppText>
					</View>
					<Switch
						value={scheme === "dark"}
						onValueChange={(on) => setTheme(on ? "dark" : "light")}
						trackColor={{ true: brand }}
						accessibilityLabel="Dark theme"
					/>
				</View>

				{/* Leave (helper and driver only) */}
				{me && !isOwner && (
					<View className="px-4 pt-6 gap-2">
						<Button
							label="Leave household"
							variant="ghost"
							onPress={confirmLeave}
							isLoading={isLeaving}
						/>
						{leaveError && (
							<AppText
								variant="caption"
								className="text-status-danger-fg text-center">
								{leaveError.message}
							</AppText>
						)}
					</View>
				)}
			</ScrollView>
		</Screen>
	);
}
