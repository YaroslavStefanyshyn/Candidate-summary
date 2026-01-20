import { useCandidateSummaryQuery } from "@features/candidateSummary";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import { Card, CardContent, Stack, Typography } from "@mui/material";
import { ErrorBoundary, HighlightedTitle, SectionTitle } from "@shared/ui";
import { AchievementsSection } from "./AchievementsSection";
import { CandidateSummarySkeleton } from "./CandidateSummarySkeleton";
import { SkillsSection } from "./SkillsSection";
import { StatusSection } from "./StatusSection";

export function CandidateSummaryCard() {
	const { data, isLoading, isError } = useCandidateSummaryQuery();

	if (isLoading) {
		return <CandidateSummarySkeleton />;
	}

	if (isError) {
		return (
			<Card
				elevation={0}
				sx={(theme) => ({
					border: `1px solid ${theme.palette.border.default}`,
				})}
			>
				<CardContent sx={{ p: 4 }}>
					<SectionTitle>Summary</SectionTitle>
					<Typography variant="body2" color="error" sx={{ mt: 2 }}>
						Failed to load candidate summary.
					</Typography>
				</CardContent>
			</Card>
		);
	}

	return (
		<ErrorBoundary>
			<Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
				<HighlightedTitle>Summary</HighlightedTitle>

				<Stack direction="row" spacing={1} alignItems="center">
					<InfoOutlinedIcon
						sx={(theme) => ({
							color: theme.palette.text.secondary,
							fontSize: 20,
						})}
					/>
					<Typography variant="body2" color="text.secondary">
						Relevant skills are highlighted
					</Typography>
				</Stack>
			</Stack>

			<Typography variant="body1" color="text.primary" sx={{ maxWidth: 960 }}>
				{data?.summary}
			</Typography>

			<Stack spacing={5} sx={{ mt: 5 }}>
				<SkillsSection
					title="Main technologies"
					items={data?.mainTechnologies ?? []}
					variant="main"
				/>

				<SkillsSection
					title="Additional skills"
					items={data?.additionalSkills ?? []}
					variant="additional"
				/>

				<AchievementsSection items={data?.achievements ?? []} />

				<StatusSection status={data?.status} />
			</Stack>
		</ErrorBoundary>
	);
}
