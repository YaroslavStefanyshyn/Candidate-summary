import { Box, styled } from "@mui/material";

type ChipVariant = "default" | "highlighted" | "main";

export const StyledChip = styled(Box, {
	shouldForwardProp: (prop) => prop !== "variant",
})<{ variant?: ChipVariant }>(({ theme, variant = "default" }) => ({
	display: "inline-flex",
	flexDirection: "column",
	justifyContent: "center",
	alignItems: "flex-start",
	border: `1px dashed ${theme.palette.border.dashed}`,
	whiteSpace: "nowrap",
	transition: "background-color 0.2s ease",

	...(variant === "main" && {
		height: 56,
		paddingInline: theme.spacing(1.5),
		paddingBlock: theme.spacing(1.25),
	}),

	...(variant === "default" && {
		paddingInline: theme.spacing(2),
		paddingBlock: theme.spacing(1),
		borderColor: theme.palette.border.light,
	}),

	...(variant === "highlighted" && {
		paddingInline: theme.spacing(1.5),
		paddingBlock: theme.spacing(1.25),
		height: 56,
		backgroundColor: theme.palette.accent.muted,
	}),
}));

export const StyledAchievementChip = styled(Box)(({ theme }) => ({
	display: "inline-flex",
	alignItems: "center",
	gap: theme.spacing(1),
	border: `1px dashed ${theme.palette.border.dashed}`,
	paddingInline: theme.spacing(2),
	paddingBlock: theme.spacing(1),
}));
