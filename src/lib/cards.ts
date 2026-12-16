import { type Difficulty, FAMILIES, type Family } from "./constants";
import type { ScoreEntry } from "./types";

/** A collectible card is locked until the quiz is completed, and holo on a perfect score. */
export type CardState = "locked" | "owned" | "holo";

export type CardRarity = "common" | "rare" | "legendary";

/** Card rarity is derived from the bias difficulty. */
export const RARITY_BY_DIFFICULTY: Record<Difficulty, CardRarity> = {
	easy: "common",
	medium: "rare",
	hard: "legendary",
};

export const getCardRarity = (difficulty: Difficulty): CardRarity =>
	RARITY_BY_DIFFICULTY[difficulty];

/** A score is perfect when the situation was avoided and every quiz question was answered right. */
export const isPerfectScore = (
	score: Pick<ScoreEntry, "situation_score" | "quiz_correct" | "quiz_total">,
): boolean =>
	score.situation_score === 1 && score.quiz_total > 0 && score.quiz_correct === score.quiz_total;

/**
 * Cards are derived from scores: no extra data is stored.
 * A bias with a score is owned, a bias with a perfect score is holo.
 */
export const getCardState = (score: ScoreEntry | undefined): CardState => {
	if (!score) return "locked";
	return isPerfectScore(score) ? "holo" : "owned";
};

export interface CollectionBias {
	/** Localized slugs of the bias: scores are stored under the slug of the language the quiz was played in. */
	slugs: string[];
	family: Family;
}

export interface FamilyProgress {
	owned: number;
	total: number;
}

export interface CollectionSummary {
	owned: number;
	holo: number;
	total: number;
	byFamily: Record<Family, FamilyProgress>;
}

/**
 * Finds the score of a bias among a user's scores, whichever language the quiz was played in.
 * A perfect score wins, then the highest total score.
 */
export const findBiasScore = (slugs: string[], scores: ScoreEntry[]): ScoreEntry | undefined => {
	const rank = (score: ScoreEntry) => (isPerfectScore(score) ? 1000 : 0) + score.total_score;
	let best: ScoreEntry | undefined;
	for (const score of scores) {
		if (!slugs.includes(score.bias_slug)) continue;
		if (!best || rank(score) > rank(best)) best = score;
	}
	return best;
};

/** Summarizes a user's collection over the published biases. Scores of unknown biases are ignored. */
export const summarizeCollection = (
	biases: CollectionBias[],
	scores: ScoreEntry[],
): CollectionSummary => {
	const byFamily = Object.fromEntries(
		FAMILIES.map((family) => [family, { owned: 0, total: 0 }]),
	) as Record<Family, FamilyProgress>;

	let owned = 0;
	let holo = 0;

	for (const bias of biases) {
		byFamily[bias.family].total += 1;
		const state = getCardState(findBiasScore(bias.slugs, scores));
		if (state === "locked") continue;
		owned += 1;
		byFamily[bias.family].owned += 1;
		if (state === "holo") holo += 1;
	}

	return { owned, holo, total: biases.length, byFamily };
};
