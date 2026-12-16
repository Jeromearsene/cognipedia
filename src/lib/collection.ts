import type { CollectionCard } from "@/components/interactive/CardCollection.svelte";
import type { Locale } from "@/i18n/i18n";
import { t } from "@/i18n/i18n";
import { extractBlurb } from "./blurb";
import { FAMILIES } from "./constants";
import type { BiasFrontmatter } from "./schemas";

/** The part of a content collection entry needed to build a card. */
export interface BiasEntry {
	/** Entry id, e.g. "anchoring/fr". */
	id: string;
	body?: string;
	data: Pick<BiasFrontmatter, "slug" | "title" | "originalName" | "family" | "difficulty">;
}

/** Entry ids look like "anchoring/fr": the folder groups the same bias across locales. */
const folderOf = (id: string): string => id.split("/")[0];

/**
 * Builds the serializable card data of the collection for a locale.
 * `allBiases` holds every locale, so scores stored under another language's slug still match.
 * Cards are grouped by family, keeping the content order inside each family.
 */
export const buildCollectionCards = (
	locale: Locale,
	allBiases: BiasEntry[],
	localizedBiases: BiasEntry[],
): CollectionCard[] =>
	[...localizedBiases]
		.sort((a, b) => FAMILIES.indexOf(a.data.family) - FAMILIES.indexOf(b.data.family))
		.map((entry) => ({
			slugs: allBiases
				.filter((bias) => folderOf(bias.id) === folderOf(entry.id))
				.map((bias) => bias.data.slug),
			href: `/${locale}/${t(locale, "slug.bias")}/${entry.data.slug}`,
			family: entry.data.family,
			difficulty: entry.data.difficulty,
			title: entry.data.title,
			originalName: entry.data.originalName,
			blurb: extractBlurb(entry.body),
		}));
