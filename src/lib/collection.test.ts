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

	it("builds one card per bias, identified by its language-independent id", () => {
		const cards = buildCollectionCards("fr", [all[0], all[2]]);

		expect(cards).toHaveLength(2);
		expect(cards[0].id).toBe("anchoring");
		expect(cards[1].id).toBe("loss-aversion");
	});

	it("gives the same id to a bias in every language", () => {
		const [fr] = buildCollectionCards("fr", [all[0]]);
		const [en] = buildCollectionCards("en", [all[1]]);

		expect(fr.id).toBe(en.id);
		expect(fr.href).not.toBe(en.href);
	});

	it("groups cards by family, keeping the content order inside a family", () => {
		const entries = [
			entry("a/fr", "a", { family: "need-to-act-fast" }),
			entry("b/fr", "b", { family: "too-much-information" }),
			entry("c/fr", "c", { family: "need-to-act-fast" }),
			entry("d/fr", "d", { family: "too-much-information" }),
		];

		const ids = buildCollectionCards("fr", entries).map((card) => card.id);

		expect(ids).toEqual(["b", "d", "a", "c"]);
	});

	it("localizes the bias page url", () => {
		expect(buildCollectionCards("fr", [all[0]])[0].href).toBe("/fr/biais/ancrage");
		expect(buildCollectionCards("en", [all[1]])[0].href).toBe("/en/bias/anchoring");
	});

	it("copies the card data and extracts the blurb", () => {
		const [card] = buildCollectionCards("fr", [all[2]]);

		expect(card).toMatchObject({
			family: "need-to-act-fast",
			difficulty: "medium",
			title: "Titre aversion-perte",
			originalName: "Original aversion-perte",
			blurb: "Une définition courte.",
		});
	});
});
