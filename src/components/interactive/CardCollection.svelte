<script lang="ts">
import TradingCard from "@/components/TradingCard.svelte";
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

/** Serializable data of one bias card, built server-side from the content collection. */
export interface CollectionCard {
	/** Localized slugs of the bias, to match scores whichever language the quiz was played in. */
	slugs: string[];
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
}

const { cards, scores, labels }: Props = $props();

type Filter = "all" | "owned" | "locked" | "holo";
const FILTERS: Filter[] = ["all", "owned", "locked", "holo"];

let filter = $state<Filter>("all");

const entries = $derived(
	cards.map((card) => ({ card, state: getCardState(findBiasScore(card.slugs, scores)) })),
);

const summary = $derived(
	summarizeCollection(
		cards.map((card) => ({ slugs: card.slugs, family: card.family })),
		scores,
	),
);

const matches = (state: CardState, active: Filter): boolean => {
	if (active === "all") return true;
	if (active === "owned") return state !== "locked";
	return state === active;
};

const visible = $derived(entries.filter((entry) => matches(entry.state, filter)));

const fill = (template: string, values: Record<string, number>): string =>
	Object.entries(values).reduce(
		(text, [key, value]) => text.replace(`{${key}}`, String(value)),
		template,
	);

const stateLabel = (state: CardState): string => labels.state[state];
</script>

<section aria-labelledby="card-collection-title">
	<h2 id="card-collection-title" class="mb-2 text-lg font-semibold">{labels.title}</h2>

	<p class="text-sm font-medium">
		{fill(labels.summary, { owned: summary.owned, total: summary.total })}
		{#if summary.holo > 0}
			<span class="text-text-secondary">· {fill(labels.holoCount, { count: summary.holo })}</span>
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
						style="background-color: var(--family-{family})"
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
					? 'border-text bg-text text-white'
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
						class="block rounded-2xl no-underline hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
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
						/>
					</a>
				</li>
			{/each}
		</ul>
	{/if}
</section>
