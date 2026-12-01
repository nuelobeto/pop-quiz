import { StatusBar, StatusBarStyle } from "expo-status-bar";
import { ReactNode } from "react";
import {
	KeyboardAvoidingView,
	Platform,
	ScrollView,
	StyleProp,
	StyleSheet,
	View,
	ViewStyle,
} from "react-native";
import { Edge, SafeAreaView } from "react-native-safe-area-context";

import { colors, spacing } from "@/constants/theme";

type ScreenProps = {
	children: ReactNode;
	scroll?: boolean;
	padded?: boolean;
	edges?: Edge[];
	keyboardAware?: boolean;
	backgroundColor?: string;
	statusBarStyle?: StatusBarStyle;
	footer?: ReactNode;
	style?: StyleProp<ViewStyle>;
	contentContainerStyle?: StyleProp<ViewStyle>;
};

export const Screen = ({
	children,
	scroll = false,
	padded = true,
	edges = ["top", "left", "right", "bottom"],
	keyboardAware = false,
	backgroundColor,
	statusBarStyle,
	footer,
	style,
	contentContainerStyle,
}: ScreenProps) => {
	const paddingStyle = padded ? styles.padded : undefined;

	const content = scroll ? (
		<ScrollView
			style={styles.flex}
			contentContainerStyle={[
				styles.scrollContent,
				paddingStyle,
				contentContainerStyle,
			]}
			keyboardShouldPersistTaps="handled"
			showsVerticalScrollIndicator={false}
		>
			{children}
		</ScrollView>
	) : (
		<View style={[styles.flex, paddingStyle, contentContainerStyle]}>
			{children}
		</View>
	);

	const body = (
		<>
			{content}
			{footer ? (
				<View style={[styles.footer, paddingStyle]}>{footer}</View>
			) : null}
		</>
	);

	return (
		<SafeAreaView
			edges={edges}
			style={[styles.flex, { backgroundColor: colors.background }, style]}
		>
			<StatusBar style="light" />
			{keyboardAware ? (
				<KeyboardAvoidingView
					style={styles.flex}
					behavior={Platform.OS === "ios" ? "padding" : undefined}
				>
					{body}
				</KeyboardAvoidingView>
			) : (
				body
			)}
		</SafeAreaView>
	);
};

const styles = StyleSheet.create({
	flex: {
		flex: 1,
	},
	padded: {
		paddingHorizontal: spacing.gutter,
	},
	scrollContent: {
		flexGrow: 1,
		paddingBottom: spacing.lg,
	},
	footer: {
		paddingVertical: spacing.sm,
	},
});
