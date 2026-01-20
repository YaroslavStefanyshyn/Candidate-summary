import { Stack } from "@mui/material";
import { EmptyPlaceholder, SectionTitle } from "@shared/ui";
import type { CandidateAchievement } from "../model/types";
import { AchievementChip } from "./components";

export function AchievementsSection({ items }: { items: CandidateAchievement[] }) {
	return (
		<>
			<SectionTitle>Rewards and achievements</SectionTitle>
			<Stack
				direction="row"
				sx={{
					display: "flex",
					flexWrap: "wrap",
					alignItems: "flex-start",
					gap: 1,
					mt: 1.25,
				}}
			>
				{items.length ? (
					items.map((achievement) => (
						<AchievementChip key={achievement.title} achievement={achievement} />
					))
				) : (
					<EmptyPlaceholder />
				)}
			</Stack>
		</>
	);
}
