import { Box, Button, Typography } from "@mui/material";
import type { ReactNode } from "react";
import { Component } from "react";

type Props = {
	children: ReactNode;
	fallback?: ReactNode;
};

type State = {
	hasError: boolean;
};

export class ErrorBoundary extends Component<Props, State> {
	public state: State = { hasError: false };

	static getDerivedStateFromError(): State {
		return { hasError: true };
	}

	private handleReset = () => {
		this.setState({ hasError: false });
	};

	render() {
		if (!this.state.hasError) {
			return this.props.children;
		}

		return (
			this.props.fallback ?? (
				<Box
					sx={{
						p: 3,
						border: "1px solid",
						borderColor: "divider",
						borderRadius: 2,
						textAlign: "center",
					}}
				>
					<Typography variant="h6" gutterBottom>
						Something went wrong
					</Typography>
					<Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
						An unexpected error occurred while rendering this section.
					</Typography>
					<Button variant="outlined" size="small" onClick={this.handleReset}>
						Try again
					</Button>
				</Box>
			)
		);
	}
}
