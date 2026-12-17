import { describe, expect, it } from "vitest";

import { fileURLToPath } from "node:url";

import { $fetch, setup } from "@nuxt/test-utils/e2e";

describe("prismic.config.json with documentAPIEndpoint", async () => {
	await setup({
		rootDir: fileURLToPath(
			new URL("./fixtures/config-file-endpoint", import.meta.url),
		),
	});

	it("queries the documentAPIEndpoint and loads the toolbar from the host in prismic.config.json", async () => {
		const html = await $fetch("/");

		expect(html).toContain(
			`<div id="endpoint">https://config-file-repository.cdn.eu.prismic.io/api/v2</div>`,
		);
		expect(html).toContain(
			'src="https://static.cdn.prismic.io/prismic.js?repo=config-file-repository.eu.prismic.io&v=5"',
		);
	});
});
