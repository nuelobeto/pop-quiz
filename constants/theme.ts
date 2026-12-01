import { TextStyle } from "react-native";

export const spacing = {
	xs: 4,
	sm: 8,
	ms: 12,
	md: 16,
	gutter: 20,
	lg: 24,
	xl: 32,
	xxl: 40,
	xxxl: 48,
} as const;

export const radii = {
	xs: 6,
	sm: 8,
	md: 10,
	lg: 14,
	xl: 18,
	xxl: 24,
	pill: 999,
} as const;

export const colors = {
	background: "#0a0a0a",
	foreground: "#fafafa",
	card: "#171717",
	card_foreground: "#fafafa",
	popover: "#171717",
	popover_foreground: "#fafafa",
	primary: "#e5e5e5",
	primary_foreground: "#171717",
	secondary: "#262626",
	secondary_foreground: "#fafafa",
	muted: "#262626",
	muted_foreground: "#a1a1a1",
	accent: "#262626",
	accent_foreground: "#fafafa",
	destructive: "#ff6467",
	border: "#ffffff1a",
	input: "#ffffff26",
	ring: "#737373",
} as const;

export const pressed = { transform: [{ scale: 0.97 }], opacity: 0.9 } as const;

export const typography = {
	display: {
		fontWeight: "800",
		fontSize: 32,
		lineHeight: 38,
		letterSpacing: -0.64,
	},
	headline: {
		fontWeight: "700",
		fontSize: 30,
		lineHeight: 36,
		letterSpacing: -0.6,
	},
	title: { fontWeight: "700", fontSize: 22, lineHeight: 28 },
	heading: { fontWeight: "700", fontSize: 20, lineHeight: 26 },
	subheading: { fontWeight: "600", fontSize: 18, lineHeight: 26 },
	body: { fontWeight: "600", fontSize: 17, lineHeight: 24 },
	bodyStrong: { fontWeight: "600", fontSize: 17, lineHeight: 24 },
	label: { fontWeight: "500", fontSize: 15, lineHeight: 20 },
	meta: { fontWeight: "600", fontSize: 14, lineHeight: 19 },
	caption: { fontWeight: "600", fontSize: 13, lineHeight: 18 },
	overline: {
		fontWeight: "700",
		fontSize: 13,
		lineHeight: 18,
		letterSpacing: 0.78,
		textTransform: "uppercase",
	},
	button: { fontWeight: "700", fontSize: 16, lineHeight: 22 },
} as const satisfies Record<string, TextStyle>;
