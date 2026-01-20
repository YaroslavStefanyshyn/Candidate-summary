const requiredEnvVars = ["VITE_AUTH_KEY"] as const;

type EnvVar = (typeof requiredEnvVars)[number];

function getEnvVar(key: EnvVar): string {
	const value = import.meta.env[key];

	if (!value) {
		throw new Error(`Missing required environment variable: ${key}`);
	}

	return value;
}

function validateEnv(): void {
	const missing = requiredEnvVars.filter((key) => !import.meta.env[key]);

	if (missing.length > 0) {
		throw new Error(`Missing required environment variables: ${missing.join(", ")}`);
	}
}

validateEnv();

export const env = {
	AUTH_KEY: getEnvVar("VITE_AUTH_KEY"),
} as const;
