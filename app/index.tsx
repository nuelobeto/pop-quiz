import { Button } from "@/components/ui/button";
import { Screen } from "@/components/ui/screen";
import { colors, spacing, typography } from "@/constants/theme";
import { Image, StyleSheet, Text, View } from "react-native";

export default function Index() {
	return (
		<Screen
			padded={false}
			footer={
				<View style={styles.footer}>
					<Button text="Start a quiz" />
				</View>
			}
		>
			<View style={styles.container}>
				<Image
					source={require("@/assets/images/pop-quiz.png")}
					style={styles.image}
					resizeMode="contain"
				/>
				<Text
					style={[
						typography.title,
						{ color: colors.foreground, textAlign: "center" },
					]}
				>
					Ready when you're not
				</Text>
				<Text
					style={[
						typography.body,
						{ color: colors.muted_foreground, textAlign: "center" },
					]}
				>
					Random questions, at random times, on things you've learnt. Short
					enough to answer anywhere.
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
	image: {
		width: 140,
		height: 140,
		borderRadius: spacing.md,
	},
	footer: {
		gap: spacing.sm,
		paddingHorizontal: spacing.lg,
		paddingTop: spacing.sm,
	},
});
