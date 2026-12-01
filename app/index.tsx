import { Button } from "@/components/ui/button";
import { Screen } from "@/components/ui/screen";
import { colors, spacing, typography } from "@/constants/theme";
import { StyleSheet, Text, View } from "react-native";

export default function Index() {
	return (
		<Screen
			padded={false}
			footer={
				<View style={styles.footer}>
					<Button text="Click me" />
				</View>
			}
		>
			<View style={styles.container}>
				<Text
					style={[
						typography.title,
						{ color: colors.foreground, textAlign: "center" },
					]}
				>
					Hello, World!
				</Text>
				<Text
					style={[
						typography.body,
						{ color: colors.muted_foreground, textAlign: "center" },
					]}
				>
					Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
					eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
					minim veniam, quis nostrud exercitation ullamco laboris nisi ut
					aliquip ex ea commodo consequat. Duis aute irure dolor in
					reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
					pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
					culpa qui officia deserunt mollit anim id est laborum.
				</Text>
			</View>
		</Screen>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		alignItems: "center",
		justifyContent: "center",
		gap: spacing.md,
		paddingHorizontal: spacing.gutter,
	},
	footer: {
		gap: spacing.sm,
		paddingHorizontal: spacing.lg,
		paddingTop: spacing.sm,
	},
});
