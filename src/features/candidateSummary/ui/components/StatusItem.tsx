import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import DoNotDisturbOnRoundedIcon from "@mui/icons-material/DoNotDisturbOnRounded";
import { Box, Stack, Typography } from "@mui/material";

type StatusItemProps = {
	label: string;
	value?: string | boolean;
};

function BooleanIcon({ value }: { value?: boolean }) {
	if (value === true) {
		return <CheckCircleRoundedIcon fontSize="small" color="success" />;
	}
	if (value === false) {
		return <DoNotDisturbOnRoundedIcon fontSize="small" color="error" />;
	}
	return null;
}

function formatValue(value?: string | boolean): string {
	if (value === undefined || value === null) {
		return "—";
	}
	if (typeof value === "boolean") {
		return value ? "Yes" : "No";
	}
	return value;
}

export function StatusItem({ label, value }: StatusItemProps) {
	const isBoolean = typeof value === "boolean";

	return (
		<Box>
			<Typography variant="caption" color="text.secondary">
				{label}
			</Typography>
			<Stack direction="row" spacing={1} alignItems="center">
				{isBoolean && <BooleanIcon value={value} />}
				<Typography variant="body2" fontWeight={600}>
					{formatValue(value)}
				</Typography>
			</Stack>
		</Box>
	);
}
