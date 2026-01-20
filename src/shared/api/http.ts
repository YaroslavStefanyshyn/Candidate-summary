import { env } from "@shared/config";
import axios from "axios";

export const http = axios.create({
	baseURL: "/api",
	headers: {
		"auth-key": env.AUTH_KEY,
	},
	timeout: 10_000,
});
