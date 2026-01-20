import type { KnipConfig } from "knip";

const config: KnipConfig = {
	entry: ["src/main.tsx"],

	project: ["src/**/*.{ts,tsx}"],

	ignore: [
		"dist/**",
		"node_modules/**",

		"eslint.config.js",
		"knip.config.ts",
	],

	ignoreExportsUsedInFile: true,
};

export default config;
