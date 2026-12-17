import prismic from "../../../src/module";

export default defineNuxtConfig({
	modules: [prismic],

	prismic: {
		endpoint: "nuxt-config-repository",
		clientConfig: { host: "dev-tools-wroom.com" },
	},
});
