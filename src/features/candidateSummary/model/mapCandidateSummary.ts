import type { ApiSkill, CandidateSummaryApiResponse } from "./apiTypes";
import type { CandidateSkill, CandidateSummary } from "./types";

function mapSkill(skill: ApiSkill): CandidateSkill {
	return {
		name: skill.title,
		experience: skill.yearsOfExperience ? `${skill.yearsOfExperience} Years` : undefined,
		highlighted: skill.main,
	};
}

export function mapCandidateSummary(api: CandidateSummaryApiResponse): CandidateSummary {
	const skills = api.profile.skills ?? [];

	return {
		summary: api.profile.summary,

		mainTechnologies: skills.filter((s) => s.main).map(mapSkill),

		additionalSkills: skills.filter((s) => !s.main).map(mapSkill),

		achievements: api.profile.achievements.map((a) => ({
			title: a.title,
			description: a.info,
		})),

		status: {
			availability: api.profile.availability,
			readyToStart: api.profile.readyToStart,
			directHire: api.profile.isDirectHirePossible,
		},
	};
}
