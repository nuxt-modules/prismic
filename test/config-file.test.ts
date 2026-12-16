import { describe, expect, it } from "vitest";

import { fileURLToPath } from "node:url";

import { $fetch, setup } from "@nuxt/test-utils/e2e";

describe("prismic.config.json", async () => {
	await setup({
		rootDir: fileURLToPath(new URL("./fixtures/config-file", import.meta.url)),
	});

	it("loads repository name and routes from prismic.config.json", async () => {
		const html = await $fetch("/");

		expect(html).toContain(
			`<div id="repository-name">config-file-repository</div>`,
		);
		expect(html).toContain(`<div id="routes-count">1</div>`);
		expect(html).toContain(`<div id="route-path">/:uid</div>`);
	});

	it("loads the host from prismic.config.json", async () => {
		const html = await $fetch("/");

		expect(html).toContain(
			`<div id="endpoint">https://config-file-repository.cdn.wroom.io/api/v2</div>`,
		);
		expect(html).toContain(
			'src="https://static.cdn.prismic.io/prismic.js?repo=config-file-repository.wroom.io&v=5"',
		);
	});
});
