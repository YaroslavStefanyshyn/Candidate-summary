import { Tooltip, Typography } from "@mui/material";
import { StyledChip } from "@shared/ui";
import type { CandidateSkill } from "../../model/types";

type SkillChipProps = {
	skill: CandidateSkill;
	variant: "main" | "additional";
};

export function SkillChip({ skill, variant }: SkillChipProps) {
	const isMain = variant === "main";
	const showExperience = isMain && Boolean(skill.experience);

	const chipVariant = showExperience ? "highlighted" : isMain ? "main" : "default";

	const chip = (
		<StyledChip variant={chipVariant}>
			<Typography variant="body2" sx={{ fontWeight: isMain ? 700 : 400 }}>
				{skill.name}
			</Typography>
			{showExperience && (
				<Typography variant="caption" color="text.secondary" sx={{ mt: 0.5 }}>
					{skill.experience}
				</Typography>
			)}
		</StyledChip>
	);

	if (!skill.highlighted) {
		return chip;
	}

	return (
		<Tooltip title="Highlighted as relevant">
			<span>{chip}</span>
		</Tooltip>
	);
}
