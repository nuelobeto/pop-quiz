import { Screen } from "@/components/ui/screen";
import { colors, spacing } from "@/constants/theme";
import { StyleSheet, Text, View } from "react-native";

export default function Index() {
	return (
		<Screen padded={false} footer={<View style={styles.footer}></View>}>
			<View style={styles.container}>
				<Text style={{ color: colors.foreground }}>Hello, World!</Text>
			</View>
		</Screen>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		alignItems: "center",
		justifyContent: "center",
	},
	footer: {
		gap: spacing.sm,
		paddingHorizontal: spacing.lg,
		paddingTop: spacing.sm,
	},
});
