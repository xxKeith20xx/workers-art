import { defineConfig } from "cf/config";
import * as entrypoint from "./src/index.js" with { type: "cf-worker" };

export default defineConfig({
	accountId: "11d8f5a87547659f224b2d0410c4b1f7",
	worker: {
		name: "workers-art",
		compatibilityDate: "2026-12-01",
		entrypoint,
		workersDev: false,
		previewUrls: false,
		observability: {
			enabled: true,
			headSamplingRate: 1,
			redactQueryString: true,
			traces: {
				enabled: true,
				headSamplingRate: 0.05,
			},
			issues: {
				enabled: true,
			},
		},
		domains: [
			"workers-art.keith20.dev",
		],
	},
});
