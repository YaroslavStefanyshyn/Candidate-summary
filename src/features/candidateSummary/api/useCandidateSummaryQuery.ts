import { http } from "@shared/api/http";
import { useQuery } from "@tanstack/react-query";
import type { CandidateSummaryApiResponse } from "../model/apiTypes";
import { mapCandidateSummary } from "../model/mapCandidateSummary";
import type { CandidateSummary } from "../model/types";

async function fetchCandidateSummary(): Promise<CandidateSummary> {
	const { data } = await http.get<CandidateSummaryApiResponse>("/candidate/summary");

	return mapCandidateSummary(data);
}

export function useCandidateSummaryQuery() {
	return useQuery({
		queryKey: ["candidate-summary"],
		queryFn: fetchCandidateSummary,
	});
}
