import { createTheme } from "@mui/material/styles";
import { borderRadius, colors, typography } from "./tokens";

declare module "@mui/material/styles" {
	interface Palette {
		accent: {
			highlight: string;
			highlightBg: string;
			muted: string;
		};
		border: {
			default: string;
			light: string;
			dashed: string;
		};
	}
	interface PaletteOptions {
		accent?: {
			highlight?: string;
			highlightBg?: string;
			muted?: string;
		};
		border?: {
			default?: string;
			light?: string;
			dashed?: string;
		};
	}
}

export const theme = createTheme({
	palette: {
		primary: {
			main: colors.primary.main,
			light: colors.primary.light,
			dark: colors.primary.dark,
		},
		text: {
			primary: colors.text.primary,
			secondary: colors.text.secondary,
		},
		background: {
			default: colors.background.default,
			paper: colors.background.paper,
		},
		error: {
			main: colors.status.error,
		},
		success: {
			main: colors.status.success,
		},
		accent: {
			highlight: colors.accent.highlight,
			highlightBg: colors.accent.highlightBg,
			muted: colors.accent.muted,
		},
		border: {
			default: colors.border.default,
			light: colors.border.light,
			dashed: colors.border.dashed,
		},
	},
	typography: {
		fontFamily: typography.fontFamily,
		fontWeightRegular: typography.fontWeights.regular,
		fontWeightMedium: typography.fontWeights.medium,
		fontWeightBold: typography.fontWeights.bold,
		h4: {
			fontWeight: typography.fontWeights.extraBold,
		},
		h6: {
			fontWeight: typography.fontWeights.bold,
		},
		body1: {
			lineHeight: typography.lineHeights.relaxed,
		},
		body2: {
			lineHeight: typography.lineHeights.tight,
		},
	},
	shape: {
		borderRadius: borderRadius.md,
	},
	components: {
		MuiCssBaseline: {
			styleOverrides: {
				body: {
					backgroundColor: colors.background.default,
				},
			},
		},
		MuiCard: {
			styleOverrides: {
				root: {
					borderRadius: borderRadius.md,
				},
			},
		},
		MuiTooltip: {
			defaultProps: {
				arrow: true,
				placement: "top",
			},
		},
	},
});
