import { CandidateSummaryCard } from "@features/candidateSummary";
import { Box, Container } from "@mui/material";

export default function App() {
	return (
		<Container maxWidth="md" sx={{ mx: "auto" }}>
			<Box sx={{ py: 4 }}>
				<CandidateSummaryCard />
			</Box>
		</Container>
	);
}
