import { Stack } from "@mui/material";
import { SectionTitle } from "@shared/ui";
import type { CandidateStatus } from "../model/types";
import { StatusItem } from "./components";

export function StatusSection({ status }: { status?: CandidateStatus }) {
	return (
		<>
			<SectionTitle>Status</SectionTitle>
			<Stack direction="row" spacing={6} sx={{ mt: 1.25 }}>
				<StatusItem label="Availability" value={status?.availability} />
				<StatusItem label="Ready to start" value={status?.readyToStart} />
				<StatusItem label="Direct hire" value={status?.directHire} />
			</Stack>
		</>
	);
}
