import { Typography } from "@mui/material";

type SectionTitleProps = {
	children: React.ReactNode;
};

export function SectionTitle({ children }: SectionTitleProps) {
	return (
		<Typography variant="h6" fontWeight={700} sx={{ mb: 0 }}>
			{children}
		</Typography>
	);
}
