import { describe, expect, it } from "vitest";
import {
	type CollectionBias,
	findBiasScore,
	getCardRarity,
	getCardState,
	isPerfectScore,
	summarizeCollection,
} from "./cards";
import type { ScoreEntry } from "./types";

const makeScore = (overrides: Partial<ScoreEntry> = {}): ScoreEntry => ({
	bias_slug: "anchoring",
	total_score: 4,
	situation_score: 1,
	quiz_correct: 3,
	quiz_total: 3,
	completed_at: "2026-12-15 10:00:00",
	...overrides,
});

describe("getCardRarity", () => {
	it("maps difficulty to rarity", () => {
		expect(getCardRarity("easy")).toBe("common");
		expect(getCardRarity("medium")).toBe("rare");
		expect(getCardRarity("hard")).toBe("legendary");
	});
});

describe("isPerfectScore", () => {
	it("is perfect when situation avoided and all quiz answers are right", () => {
		expect(isPerfectScore(makeScore())).toBe(true);
	});

	it("is not perfect when the biased option was chosen", () => {
		expect(isPerfectScore(makeScore({ situation_score: 0 }))).toBe(false);
	});

	it("is not perfect when a quiz answer is wrong", () => {
		expect(isPerfectScore(makeScore({ quiz_correct: 2 }))).toBe(false);
	});

	it("is not perfect without quiz questions", () => {
		expect(isPerfectScore(makeScore({ quiz_correct: 0, quiz_total: 0 }))).toBe(false);
	});
});

describe("getCardState", () => {
	it("is locked without a score", () => {
		expect(getCardState(undefined)).toBe("locked");
	});

	it("is owned with a non-perfect score", () => {
		expect(getCardState(makeScore({ quiz_correct: 1 }))).toBe("owned");
	});

	it("is holo with a perfect score", () => {
		expect(getCardState(makeScore())).toBe("holo");
	});
});

describe("findBiasScore", () => {
	it("returns undefined when no score matches", () => {
		expect(findBiasScore("anchoring", [makeScore({ bias_slug: "other" })])).toBeUndefined();
	});

	it("finds the score by bias id", () => {
		const score = makeScore({ bias_slug: "loss-aversion" });

		expect(findBiasScore("loss-aversion", [makeScore(), score])).toBe(score);
	});
});

describe("summarizeCollection", () => {
	const biases: CollectionBias[] = [
		{ id: "anchoring", family: "too-much-information" },
		{ id: "availability", family: "too-much-information" },
		{ id: "loss-aversion", family: "need-to-act-fast" },
	];

	it("counts owned, holo and progress per family", () => {
		const scores = [
			makeScore({ bias_slug: "anchoring" }),
			makeScore({ bias_slug: "loss-aversion", quiz_correct: 1 }),
		];

		expect(summarizeCollection(biases, scores)).toEqual({
			owned: 2,
			holo: 1,
			total: 3,
			byFamily: {
				"too-much-information": { owned: 1, total: 2 },
				"not-enough-meaning": { owned: 0, total: 0 },
				"need-to-act-fast": { owned: 1, total: 1 },
				"what-to-remember": { owned: 0, total: 0 },
			},
		});
	});

	it("ignores scores of biases that are not published", () => {
		const summary = summarizeCollection(biases, [makeScore({ bias_slug: "removed-bias" })]);

		expect(summary.owned).toBe(0);
		expect(summary.holo).toBe(0);
	});

	it("handles an empty collection", () => {
		expect(summarizeCollection([], []).total).toBe(0);
	});
});
