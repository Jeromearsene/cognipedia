<script lang="ts">
import TradingCard from "@/components/TradingCard.svelte";
import type { Locale } from "@/i18n/i18n";
import {
	type CardState,
	findBiasScore,
	getCardRarity,
	getCardState,
	summarizeCollection,
} from "@/lib/cards";
import { type Difficulty, FAMILIES, type Family } from "@/lib/constants";
import type { CardCollectionLabels } from "@/lib/labels";
import type { ScoreEntry } from "@/lib/types";
import { cards_holo_count, cards_number, cards_summary } from "@/paraglide/messages";

/** Serializable data of one bias card, built server-side from the content collection. */
export interface CollectionCard {
	/** Language-independent bias id, to match scores whichever language the quiz was played in. */
	id: string;
	/** Collector number of the bias. */
	number: number;
	href: string;
	family: Family;
	difficulty: Difficulty;
	title: string;
	originalName: string;
	blurb: string;
}

interface Props {
	cards: CollectionCard[];
	scores: ScoreEntry[];
	labels: CardCollectionLabels;
	/** Page locale: islands resolve to the base locale on the client, so message calls must pass it. */
	locale: Locale;
}

const { cards, scores, labels, locale }: Props = $props();

type Filter = "all" | "owned" | "locked" | "holo";
const FILTERS: Filter[] = ["all", "owned", "locked", "holo"];

let filter = $state<Filter>("all");

const entries = $derived(
	cards.map((card) => ({ card, state: getCardState(findBiasScore(card.id, scores)) })),
);

const summary = $derived(
	summarizeCollection(
		cards.map((card) => ({ id: card.id, family: card.family })),
		scores,
	),
);

const matches = (state: CardState, active: Filter): boolean => {
	if (active === "all") return true;
	if (active === "owned") return state !== "locked";
	return state === active;
};

const visible = $derived(entries.filter((entry) => matches(entry.state, filter)));

const stateLabel = (state: CardState): string => labels.state[state];

/** Collector number on two digits, e.g. "N° 07". */
const numberLabel = (number: number): string =>
	cards_number({ number: String(number).padStart(2, "0") }, { locale });
</script>

<section aria-labelledby="card-collection-title">
	<h2 id="card-collection-title" class="mb-2 text-lg font-semibold">{labels.title}</h2>

	<p class="text-sm font-medium">
		{cards_summary({ owned: summary.owned, total: summary.total }, { locale })}
		{#if summary.holo > 0}
			<span class="text-text-secondary">· {cards_holo_count({ count: summary.holo }, { locale })}</span>
		{/if}
	</p>

	<ul class="mt-3 flex flex-wrap gap-2">
		{#each FAMILIES as family}
			{#if summary.byFamily[family].total > 0}
				<li
					class="flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-sm"
				>
					<span
						class="size-2.5 rounded-sm"
						style="background-color: var(--family-{family}-2)"
						aria-hidden="true"
					></span>
					<span>{labels.families[family]}</span>
					<span class="font-semibold">
						{summary.byFamily[family].owned}/{summary.byFamily[family].total}
					</span>
				</li>
			{/if}
		{/each}
	</ul>

	<div class="mt-5 flex flex-wrap gap-2" role="group" aria-label={labels.filtersLabel}>
		{#each FILTERS as key}
			<button
				type="button"
				class="min-h-11 rounded-full border px-4 text-sm font-medium {filter === key
					? 'border-accent bg-accent text-on-accent'
					: 'border-border bg-surface text-text hover:border-text-secondary'}"
				aria-pressed={filter === key}
				onclick={() => (filter = key)}
			>
				{labels.filters[key]}
			</button>
		{/each}
	</div>

	{#if visible.length === 0}
		<p class="mt-6 text-text-secondary">{labels.empty}</p>
	{:else}
		<ul class="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5">
			{#each visible as { card, state } (card.href)}
				<li>
					<a
						href={card.href}
						class="hoverlift block rounded-2xl no-underline hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
					>
						<TradingCard
							family={card.family}
							familyLabel={labels.families[card.family]}
							rarity={getCardRarity(card.difficulty)}
							rarityLabel={labels.rarity[getCardRarity(card.difficulty)]}
							{state}
							stateLabel={stateLabel(state)}
							title={card.title}
							originalName={card.originalName}
							blurb={card.blurb}
							lockedHint={labels.lockedHint}
							numberLabel={numberLabel(card.number)}
						/>
					</a>
				</li>
			{/each}
		</ul>
	{/if}
</section>
