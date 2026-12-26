/** @vitest-environment jsdom */

import "@testing-library/jest-dom/vitest";
import { MantineProvider } from "@mantine/core";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { SiteHeader } from "@/shared/ui/site/Header";

vi.mock("@/components/NavControls", () => ({
	ThemeToggle: () => <button type="button">theme</button>,
}));

vi.mock("@/shared/i18n/use-translation", () => ({
	useTranslation: () => ({ t: (key: string) => key, locale: "en" }),
}));

if (typeof window.matchMedia !== "function") {
	Object.defineProperty(window, "matchMedia", {
		writable: true,
		value: (query: string) => ({
			matches: false,
			media: query,
			onchange: null,
			addListener: () => {},
			removeListener: () => {},
			addEventListener: () => {},
			removeEventListener: () => {},
			dispatchEvent: () => false,
		}),
	});
}

const mockTranslations = {
	features: "Features",
	docs: "Docs",
	pricing: "Pricing",
	download: "Download",
	login: "Sign in",
	getStarted: "Get started",
	menuTitle: "Menu",
	openMenuAria: "Open navigation menu",
};

function renderHeader(props: { hideAuth?: boolean; translations?: typeof mockTranslations } = {}) {
	return render(
		<MantineProvider>
			<SiteHeader translations={props.translations ?? mockTranslations} hideAuth={props.hideAuth} />
		</MantineProvider>,
	);
}

describe("SiteHeader", () => {
	afterEach(() => {
		vi.unstubAllEnvs();
	});

	it("renders shared marketing navigation links", () => {
		renderHeader();

		expect(
			screen.getAllByRole("link", { name: "Docs" })[0].getAttribute("href"),
		).toBe("/docs");
		expect(
			screen.getAllByRole("link", { name: "Pricing" })[0].getAttribute("href"),
		).toBe("/pricing");
		expect(
			screen.getAllByRole("link", { name: "Download" })[0].getAttribute("href"),
		).toBe("/download");
		expect(
			screen.getAllByRole("link", { name: "Sign in" })[0].getAttribute("href"),
		).toBe("/login");
	});

	it("renders a mobile navigation trigger button", () => {
		renderHeader();

		expect(screen.getByRole("button", { name: "Open navigation menu" })).toBeInTheDocument();
	});

	it("opens the mobile menu when the trigger is clicked", async () => {
		const user = userEvent.setup();
		renderHeader();

		const trigger = screen.getByRole("button", { name: "Open navigation menu" });
		await user.click(trigger);

		expect(trigger.closest("details")).toHaveAttribute("open");
	});

	it("hides auth links when hideAuth is set", () => {
		renderHeader({ hideAuth: true });

		expect(screen.queryAllByRole("link", { name: "Sign in" })).toHaveLength(0);
		expect(screen.queryAllByRole("link", { name: "Get started" })).toHaveLength(0);
	});

	it("hides unavailable sign-in actions in the public static build", () => {
		vi.stubEnv("TASTILE_STATIC_SITE", "1");
		renderHeader();

		expect(screen.queryAllByRole("link", { name: "Sign in" })).toHaveLength(0);
		expect(screen.getAllByRole("link", { name: "Get started" })[0]).toHaveAttribute(
			"href",
			"/docs",
		);
		expect(screen.getAllByRole("link", { name: "Pricing" })[0]).toHaveAttribute(
			"href",
			"/pricing",
		);
	});
});
