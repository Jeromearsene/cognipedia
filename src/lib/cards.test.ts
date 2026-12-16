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
		expect(
			findBiasScore(["anchoring", "ancrage"], [makeScore({ bias_slug: "other" })]),
		).toBeUndefined();
	});

	it("finds a score stored under any localized slug", () => {
		const score = makeScore({ bias_slug: "ancrage" });

		expect(findBiasScore(["anchoring", "ancrage"], [score])).toBe(score);
	});

	it("prefers a perfect score over a higher non-perfect one", () => {
		const perfect = makeScore({
			bias_slug: "anchoring",
			quiz_correct: 3,
			quiz_total: 3,
			total_score: 4,
		});
		const other = makeScore({
			bias_slug: "ancrage",
			situation_score: 0,
			quiz_correct: 3,
			quiz_total: 3,
			total_score: 3,
		});

		expect(findBiasScore(["anchoring", "ancrage"], [other, perfect])).toBe(perfect);
	});

	it("keeps the highest total score when none is perfect", () => {
		const low = makeScore({ bias_slug: "anchoring", quiz_correct: 1, total_score: 2 });
		const high = makeScore({ bias_slug: "ancrage", quiz_correct: 2, total_score: 3 });

		expect(findBiasScore(["anchoring", "ancrage"], [low, high])).toBe(high);
	});
});

describe("summarizeCollection", () => {
	const biases: CollectionBias[] = [
		{ slugs: ["anchoring", "ancrage"], family: "too-much-information" },
		{ slugs: ["availability", "disponibilite"], family: "too-much-information" },
		{ slugs: ["loss-aversion", "aversion-perte"], family: "need-to-act-fast" },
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

	it("counts a bias once when it was played in both languages", () => {
		const scores = [
			makeScore({ bias_slug: "anchoring", quiz_correct: 1 }),
			makeScore({ bias_slug: "ancrage" }),
		];

		const summary = summarizeCollection(biases, scores);

		expect(summary.owned).toBe(1);
		expect(summary.holo).toBe(1);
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
