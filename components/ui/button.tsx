import {
	colors,
	pressed as pressedStyle,
	radii,
	spacing,
	typography,
} from "@/constants/theme";
import { Pressable, StyleSheet, Text } from "react-native";

type ButtonProps = {
	text: string;
};

export const Button = ({ text }: ButtonProps) => {
	return (
		<Pressable
			style={({ pressed }) => [styles.button, pressed && pressedStyle]}
		>
			<Text style={typography.button}>{text}</Text>
		</Pressable>
	);
};

const styles = StyleSheet.create({
	button: {
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "center",
		paddingVertical: spacing.sm,
		borderWidth: 1.5,
		backgroundColor: colors.primary,
		borderRadius: radii.md,
		height: 48,
	},
});
