import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { JSDOM } from "jsdom";

function page(path: string) {
	const html = readFileSync(new URL(`../../site/dist/${path}index.html`, import.meta.url), "utf8");
	return JSDOM.fragment(html);
}

function links(root: ParentNode, selector: string) {
	return Array.from(root.querySelectorAll(selector), (link) => link.getAttribute("href"));
}

for (const prefix of ["", "ja/", "es/", "ko/", "zh-CN/"]) {
	test(`/${prefix} offers public destinations on desktop and mobile`, () => {
		const home = page(prefix);
		const docs = `/${prefix}docs/`;
		const pricing = `/${prefix}pricing/`;
		const download = `/${prefix}download/`;
		for (const menu of ["header > div > nav > a", "header details nav a"]) {
			expect(links(home, menu)).toEqual([docs, pricing, download, docs]);
		}
		expect(links(home, "footer a")).toEqual(expect.arrayContaining([docs, pricing, download]));
		expect(links(home, "main a")).toContain(`/${prefix}docs/availability/`);
	});

	test(`/${prefix}download/ explains access and keeps CLI releases reachable`, () => {
		const distribution = page(`${prefix}download/`);
		expect(links(distribution, "main li a")).toEqual(expect.arrayContaining([
			`/${prefix}docs/availability/`,
			"https://github.com/tastile/tastile-cli/releases",
		]));
		for (const content of [page(prefix), distribution, page(`${prefix}docs/availability/`)]) {
			for (const href of links(content, "a[href]")) {
				expect(href).not.toMatch(/app\.tastile\.app|\/login\b|\/blob\/release-1-1-0\//);
			}
		}
	});
}
