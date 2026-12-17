import type { CollectionCard } from "@/components/interactive/CardCollection.svelte";
import type { Locale } from "@/i18n/i18n";
import { getSlug } from "@/i18n/i18n";
import { extractBlurb } from "./blurb";
import { FAMILIES } from "./constants";
import type { BiasFrontmatter } from "./schemas";
import { getBiasId } from "./utils";

/** The part of a content collection entry needed to build a card. */
export interface BiasEntry {
	/** Entry id, e.g. "anchoring/fr". */
	id: string;
	body?: string;
	data: Pick<
		BiasFrontmatter,
		"slug" | "title" | "originalName" | "family" | "number" | "difficulty"
	>;
}

/**
 * Builds the serializable card data of the collection for a locale.
 * Each card carries the language-independent bias id, so it matches the user's scores
 * whichever language the quiz was played in.
 * Cards are grouped by family, then ordered by collector number inside each family.
 */
export const buildCollectionCards = (locale: Locale, biases: BiasEntry[]): CollectionCard[] =>
	[...biases]
		.sort(
			(a, b) =>
				FAMILIES.indexOf(a.data.family) - FAMILIES.indexOf(b.data.family) ||
				a.data.number - b.data.number,
		)
		.map((entry) => ({
			id: getBiasId(entry),
			number: entry.data.number,
			href: `/${locale}/${getSlug("bias", locale)}/${entry.data.slug}`,
			family: entry.data.family,
			difficulty: entry.data.difficulty,
			title: entry.data.title,
			originalName: entry.data.originalName,
			blurb: extractBlurb(entry.body),
		}));
