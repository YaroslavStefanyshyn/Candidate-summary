import StarRoundedIcon from "@mui/icons-material/StarRounded";
import { Tooltip, Typography } from "@mui/material";
import { StyledAchievementChip } from "@shared/ui";
import type { CandidateAchievement } from "../../model/types";

type AchievementChipProps = {
	achievement: CandidateAchievement;
};

export function AchievementChip({ achievement }: AchievementChipProps) {
	return (
		<Tooltip title={achievement.description ?? "No additional info"}>
			<StyledAchievementChip>
				<StarRoundedIcon sx={{ fontSize: 18 }} />
				<Typography variant="body2">{achievement.title}</Typography>
			</StyledAchievementChip>
		</Tooltip>
	);
}
