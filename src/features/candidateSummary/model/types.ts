export type CandidateSkill = {
	name: string;
	experience?: string;
	highlighted?: boolean;
};

export type CandidateAchievement = {
	title: string;
	description?: string;
};

export type CandidateStatus = {
	availability?: string;
	readyToStart?: string;
	directHire?: boolean;
};

export type CandidateSummary = {
	summary?: string;
	mainTechnologies: CandidateSkill[];
	additionalSkills: CandidateSkill[];
	achievements: CandidateAchievement[];
	status: CandidateStatus;
};
