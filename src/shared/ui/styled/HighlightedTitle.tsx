import { Box, styled, Typography } from "@mui/material";

const TitleWrapper = styled(Box)({
	position: "relative",
	display: "inline-block",
});

const TitleText = styled(Typography)(({ theme }) => ({
	position: "relative",
	zIndex: 1,
	fontWeight: theme.typography.fontWeightBold,
})) as typeof Typography;

const Underline = styled(Box)(({ theme }) => ({
	position: "absolute",
	left: 0,
	bottom: 0,
	width: "100%",
	height: 18,
	backgroundColor: theme.palette.accent.highlight,
	zIndex: 0,
}));

type HighlightedTitleProps = {
	children: React.ReactNode;
};

export function HighlightedTitle({ children }: HighlightedTitleProps) {
	return (
		<TitleWrapper>
			<TitleText variant="h4">{children}</TitleText>
			<Underline />
		</TitleWrapper>
	);
}
