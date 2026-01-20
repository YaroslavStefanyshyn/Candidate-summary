export type ApiSkill = {
	id: string;
	title: string;
	yearsOfExperience?: number;
	main: boolean;
};

export type ApiAchievement = {
	id: string;
	title: string;
	info: string;
};

export type ApiProfile = {
	summary: string;
	availability: string;
	availaibityHours?: string;
	readyToStart: string;
	isDirectHirePossible: boolean;
	skills: ApiSkill[];
	achievements: ApiAchievement[];
};

export type CandidateSummaryApiResponse = {
	profile: ApiProfile;
};
