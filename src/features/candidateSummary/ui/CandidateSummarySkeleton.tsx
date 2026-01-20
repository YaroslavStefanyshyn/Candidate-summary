import { Box, Card, CardContent, Skeleton, Stack } from "@mui/material";

export function CandidateSummarySkeleton() {
	return (
		<Card elevation={0} sx={{ border: "1px solid", borderColor: "divider" }}>
			<CardContent sx={{ p: 4 }}>
				<Stack direction="row" justifyContent="space-between" alignItems="center">
					<Skeleton variant="text" width={160} height={44} />
					<Skeleton variant="text" width={220} />
				</Stack>

				<Box sx={{ mt: 3 }}>
					<Skeleton variant="text" />
					<Skeleton variant="text" />
					<Skeleton variant="text" width="80%" />
				</Box>

				<Box sx={{ mt: 5 }}>
					<Skeleton variant="text" width={180} />
					<Stack direction="row" spacing={2} flexWrap="wrap" sx={{ mt: 2 }}>
						<Skeleton variant="rectangular" width={140} height={56} />
						<Skeleton variant="rectangular" width={140} height={56} />
						<Skeleton variant="rectangular" width={140} height={56} />
					</Stack>
				</Box>

				<Box sx={{ mt: 5 }}>
					<Skeleton variant="text" width={160} />
					<Stack direction="row" spacing={1.5} flexWrap="wrap" sx={{ mt: 2 }}>
						<Skeleton variant="rectangular" width={100} height={40} />
						<Skeleton variant="rectangular" width={120} height={40} />
						<Skeleton variant="rectangular" width={90} height={40} />
						<Skeleton variant="rectangular" width={140} height={40} />
					</Stack>
				</Box>

				<Box sx={{ mt: 5 }}>
					<Skeleton variant="text" width={220} />
					<Stack direction="row" spacing={2} flexWrap="wrap" sx={{ mt: 2 }}>
						<Skeleton variant="rectangular" width={180} height={40} />
						<Skeleton variant="rectangular" width={140} height={40} />
					</Stack>
				</Box>
			</CardContent>
		</Card>
	);
}
