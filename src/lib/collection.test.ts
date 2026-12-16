import { describe, expect, it } from "vitest";
import { type BiasEntry, buildCollectionCards } from "./collection";

const entry = (
	id: string,
	slug: string,
	overrides: Partial<BiasEntry["data"]> = {},
): BiasEntry => ({
	id,
	body: "## Définition\n\nUne **définition** courte.\n\n## Mécanisme\n\nAutre chose.",
	data: {
		slug,
		title: `Titre ${slug}`,
		originalName: `Original ${slug}`,
		family: "too-much-information",
		difficulty: "easy",
		...overrides,
	},
});

describe("buildCollectionCards", () => {
	const all = [
		entry("anchoring/fr", "ancrage"),
		entry("anchoring/en", "anchoring"),
		entry("loss-aversion/fr", "aversion-perte", {
			family: "need-to-act-fast",
			difficulty: "medium",
		}),
		entry("loss-aversion/en", "loss-aversion", {
			family: "need-to-act-fast",
			difficulty: "medium",
		}),
	];

	it("builds one card per localized bias with the slugs of every language", () => {
		const cards = buildCollectionCards("fr", all, [all[0], all[2]]);

		expect(cards).toHaveLength(2);
		expect(cards[0].slugs).toEqual(["ancrage", "anchoring"]);
		expect(cards[1].slugs).toEqual(["aversion-perte", "loss-aversion"]);
	});

	it("groups cards by family, keeping the content order inside a family", () => {
		const entries = [
			entry("a/fr", "a", { family: "need-to-act-fast" }),
			entry("b/fr", "b", { family: "too-much-information" }),
			entry("c/fr", "c", { family: "need-to-act-fast" }),
			entry("d/fr", "d", { family: "too-much-information" }),
		];

		const slugs = buildCollectionCards("fr", entries, entries).map((card) => card.slugs[0]);

		expect(slugs).toEqual(["b", "d", "a", "c"]);
	});

	it("localizes the bias page url", () => {
		expect(buildCollectionCards("fr", all, [all[0]])[0].href).toBe("/fr/biais/ancrage");
		expect(buildCollectionCards("en", all, [all[1]])[0].href).toBe("/en/bias/anchoring");
	});

	it("copies the card data and extracts the blurb", () => {
		const [card] = buildCollectionCards("fr", all, [all[2]]);

		expect(card).toMatchObject({
			family: "need-to-act-fast",
			difficulty: "medium",
			title: "Titre aversion-perte",
			originalName: "Original aversion-perte",
			blurb: "Une définition courte.",
		});
	});
});
