export const colors = {
	primary: {
		main: "#1A1A1A",
		light: "#6F6F6F",
		dark: "#000000",
	},
	accent: {
		highlight: "#D7FF00",
		highlightBg: "#F3FFD6",
		muted: "#EAEAEA",
	},
	text: {
		primary: "#1A1A1A",
		secondary: "#8C8C8C",
		muted: "#6F6F6F",
	},
	border: {
		default: "#E0E0E0",
		light: "#D0D0D0",
		dashed: "#BDBDBD",
	},
	background: {
		default: "#FFFFFF",
		paper: "#FFFFFF",
	},
	status: {
		error: "#D32F2F",
		success: "#2E7D32",
	},
} as const;

export const spacing = {
	xs: 4,
	sm: 8,
	md: 16,
	lg: 24,
	xl: 32,
	xxl: 40,
} as const;

export const typography = {
	fontFamily: "Inter, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif",
	fontWeights: {
		regular: 400,
		medium: 500,
		semiBold: 600,
		bold: 700,
		extraBold: 800,
	},
	lineHeights: {
		tight: 1.2,
		normal: 1.5,
		relaxed: 1.6,
	},
} as const;

export const borderRadius = {
	sm: 4,
	md: 8,
	lg: 12,
} as const;
