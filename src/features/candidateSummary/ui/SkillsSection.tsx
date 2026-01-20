import { Stack } from "@mui/material";
import { EmptyPlaceholder, SectionTitle } from "@shared/ui";
import type { CandidateSkill } from "../model/types";
import { SkillChip } from "./components";

type SkillsSectionProps = {
	title: string;
	items: CandidateSkill[];
	variant: "main" | "additional";
};

export function SkillsSection({ title, items, variant }: SkillsSectionProps) {
	return (
		<>
			<SectionTitle>{title}</SectionTitle>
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
					items.map((skill) => <SkillChip key={skill.name} skill={skill} variant={variant} />)
				) : (
					<EmptyPlaceholder />
				)}
			</Stack>
		</>
	);
}
