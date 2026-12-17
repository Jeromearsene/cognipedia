<script lang="ts">
import { tilt } from "@levita-js/svelte";
import "@levita-js/svelte/style.css";
import type { CardRarity, CardState } from "@/lib/cards";
import type { Family } from "@/lib/constants";
import { prefersReducedMotion } from "@/lib/motion";

interface Props {
	family: Family;
	familyLabel: string;
	rarity: CardRarity;
	rarityLabel: string;
	state: CardState;
	/** Label of the state shown in the footer (e.g. "Locked", "Owned", "Holo"). */
	stateLabel: string;
	title: string;
	originalName: string;
	/** Short definition, hidden when the card is too small to read it. */
	blurb?: string;
	/** Text shown instead of the blurb when the card is locked. */
	lockedHint: string;
	/** Card number label, already formatted (e.g. "No. 01"). Omitted until biases have a stable number. */
	numberLabel?: string;
	/** SVG path data (64x64 grid) drawn in the illustration area. */
	glyphPath?: string;
}

/** Fallback pictogram, until each bias provides its own. */
const DEFAULT_GLYPH_PATH =
	"M6 32C15 18 49 18 58 32C49 46 15 46 6 32ZM24 32a8 8 0 1 0 16 0a8 8 0 1 0 -16 0";

const {
	family,
	familyLabel,
	rarity,
	rarityLabel,
	state,
	stateLabel,
	title,
	originalName,
	blurb = "",
	lockedHint,
	numberLabel = "",
	glyphPath = DEFAULT_GLYPH_PATH,
}: Props = $props();

const RARITY_PIPS: Record<CardRarity, number> = { common: 1, rare: 2, legendary: 3 };

const locked = $derived(state === "locked");
const holo = $derived(state === "holo");
const pips = $derived(RARITY_PIPS[rarity]);

/** Applies the tilt effect only to cards the user owns, and not to visitors who prefer reduced motion. */
const ownedTilt = (node: HTMLElement, enabled: boolean) => {
	if (!enabled || prefersReducedMotion()) return {};
	return tilt(node, { scale: 1.03, glare: true, maxGlare: holo ? 0.35 : 0.15 });
};
</script>

<div
  class="card-box"
  data-state={state}
  data-rarity={rarity}
  style="--fam: var(--card-{family}); --fam-deep: var(--card-{family}-deep)"
  use:ownedTilt={!locked}
>
  <article class="card" aria-label={title}>
    <div class="paper">
      <div class="head">
        {#if numberLabel}
          <span class="number">{numberLabel}</span>
        {/if}
        <span class="rarity">
          <span class="rarity-label">{rarityLabel}</span>
          <span class="pips" aria-hidden="true">
            {#each [1, 2, 3] as pip}
              <span class="pip" class:filled={pip <= pips}></span>
            {/each}
          </span>
        </span>
      </div>

      <div class="art">
        <svg class="rings" aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
          <g fill="none" stroke="currentColor" stroke-opacity="0.22" stroke-width="0.8">
            <circle cx="50" cy="50" r="18" />
            <circle cx="50" cy="50" r="30" />
            <circle cx="50" cy="50" r="42" />
            <circle cx="50" cy="50" r="54" />
            <circle cx="50" cy="50" r="66" />
          </g>
        </svg>
        <svg
          class="glyph"
          aria-hidden="true"
          viewBox="0 0 64 64"
          fill="none"
          stroke="currentColor"
          stroke-width="3"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d={glyphPath} />
        </svg>
        {#if locked}
          <span class="lock" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="5" y="11" width="14" height="9" rx="2" />
              <path d="M8 11V8a4 4 0 0 1 8 0v3" />
            </svg>
          </span>
        {/if}
        {#if holo}
          <div class="holo" aria-hidden="true"></div>
          <div class="shine" aria-hidden="true"></div>
        {/if}
      </div>

      <div class="titles">
        <h3 class="title">{title}</h3>
        <p class="original">{originalName}</p>
      </div>

      <p class="blurb">{locked ? lockedHint : blurb}</p>

      <div class="foot">
        <span class="foot-family">{familyLabel}</span>
        <span class="foot-state">{stateLabel}</span>
      </div>
    </div>
  </article>
</div>

<style>
	.card-box {
		--frame-bg: var(--fam);
		--frame-border: var(--fam-deep);
		--paper: #fffdf8;
		--ink: var(--fam-deep);
		width: 100%;
		aspect-ratio: 5 / 7;
		container-type: inline-size;
	}

	.card-box[data-rarity="rare"] {
		--frame-bg: linear-gradient(
			135deg,
			var(--fam) 0%,
			#d6d3d1 26%,
			#78716c 48%,
			#e7e5e4 70%,
			var(--fam) 100%
		);
		--frame-border: #57534e;
	}

	.card-box[data-rarity="legendary"] {
		--frame-bg: linear-gradient(
			135deg,
			var(--fam) 0%,
			#fcd34d 24%,
			#b45309 48%,
			#fde68a 72%,
			var(--fam) 100%
		);
		--frame-border: #92400e;
	}

	.card-box[data-state="locked"] {
		--frame-bg: #d6d3d1;
		--frame-border: #a8a29e;
		--paper: #f5f5f4;
		--ink: #57534e;
	}

	/* Everything below is sized in em, so the card scales with its container width. */
	.card {
		font-size: calc(100cqw / 17.5);
		width: 17.5em;
		height: 24.5em;
		box-sizing: border-box;
		display: flex;
		padding: 0.45em;
		border-radius: 1.1em;
		border: 0.1em solid var(--frame-border);
		background: var(--frame-bg);
		box-shadow:
			0 0.6em 1.4em rgb(28 25 23 / 0.22),
			0 0.1em 0.25em rgb(28 25 23 / 0.2);
	}

	.card-box[data-state="locked"] .card {
		box-shadow: 0 0.3em 0.8em rgb(28 25 23 / 0.1);
	}

	.card-box[data-state="holo"] .card {
		box-shadow:
			0 0 1.4em rgb(168 85 247 / 0.45),
			0 0.6em 1.4em rgb(28 25 23 / 0.22);
	}

	.paper {
		position: relative;
		flex: 1 1 auto;
		min-width: 0;
		box-sizing: border-box;
		display: flex;
		flex-direction: column;
		overflow: hidden;
		border-radius: 0.72em;
		border: 0.2em solid var(--fam);
		background: var(--paper);
	}

	.card-box[data-state="locked"] .paper {
		border-style: dashed;
		border-color: #a8a29e;
	}

	.head {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 0.6em 0.8em 0.5em;
	}

	.number {
		font-size: 0.85em;
		font-weight: 800;
		color: var(--ink);
	}

	.card-box[data-state="locked"] .number {
		color: #57534e;
	}

	.rarity {
		margin-left: auto;
		display: flex;
		align-items: center;
		gap: 0.45em;
	}

	.rarity-label {
		font-size: 0.68em;
		font-weight: 600;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: #44403c;
	}

	.pips {
		display: flex;
		gap: 0.25em;
	}

	.pip {
		width: 0.6em;
		height: 0.6em;
		box-sizing: border-box;
		border-radius: 50%;
		border: 0.12em solid var(--pip, #57534e);
	}

	.pip.filled {
		background: var(--pip, #57534e);
	}

	.card-box[data-rarity="common"] .pip {
		--pip: var(--fam);
	}

	.card-box[data-rarity="legendary"] .pip {
		--pip: #b45309;
	}

	.card-box[data-state="locked"] .pip {
		--pip: #78716c;
	}

	.art {
		position: relative;
		flex: 1 1 auto;
		min-height: 6em;
		margin: 0 0.7em;
		display: flex;
		align-items: center;
		justify-content: center;
		overflow: hidden;
		border-radius: 0.55em;
		color: #fff;
		background:
			radial-gradient(circle at 30% 20%, rgb(255 255 255 / 0.28), rgb(255 255 255 / 0) 55%),
			linear-gradient(155deg, var(--fam) 0%, var(--fam-deep) 100%);
	}

	.card-box[data-state="locked"] .art {
		color: #a8a29e;
		background: repeating-linear-gradient(
			135deg,
			#e7e5e4 0,
			#e7e5e4 0.45em,
			#f1efed 0.45em,
			#f1efed 0.9em
		);
	}

	.rings {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
	}

	.glyph {
		position: relative;
		width: 5.4em;
		height: 5.4em;
	}

	.lock {
		position: absolute;
		right: 0.6em;
		bottom: 0.6em;
		display: flex;
		align-items: center;
		justify-content: center;
		width: 2.1em;
		height: 2.1em;
		border-radius: 50%;
		background: #44403c;
		color: #fff;
	}

	.lock svg {
		width: 1.1em;
		height: 1.1em;
	}

	.titles {
		padding: 0.7em 0.8em 0.25em;
		text-align: center;
	}

	.title {
		margin: 0;
		font-family: var(--font-heading);
		font-size: 1.25em;
		font-weight: 800;
		line-height: 1.1;
		text-wrap: balance;
		color: var(--ink);
	}

	.original {
		margin: 0.4em 0 0;
		font-size: 0.72em;
		font-style: italic;
		color: #57534e;
	}

	.blurb {
		display: -webkit-box;
		-webkit-line-clamp: 3;
		line-clamp: 3;
		-webkit-box-orient: vertical;
		overflow: hidden;
		margin: 0;
		padding: 0.45em 0.9em 0.2em;
		font-size: 0.78em;
		line-height: 1.35;
		text-align: center;
		color: #292524;
	}

	/* Too small to read: keep the card compact and let the illustration grow. */
	@container (max-width: 190px) {
		.blurb {
			display: none;
		}
	}

	.foot {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.5em;
		margin-top: auto;
		padding: 0.5em 0.8em 0.65em;
		font-size: 0.64em;
		letter-spacing: 0.06em;
		text-transform: uppercase;
	}

	.foot-family {
		font-weight: 600;
		color: #57534e;
	}

	.foot-state {
		font-weight: 700;
		color: #166534;
	}

	.card-box[data-state="holo"] .foot-state {
		color: #6b21a8;
	}

	.card-box[data-state="locked"] .foot-state {
		color: #57534e;
	}

	.holo,
	.shine {
		position: absolute;
		inset: 0;
		pointer-events: none;
	}

	.holo {
		background: linear-gradient(
			112deg,
			rgb(255 255 255 / 0) 18%,
			rgb(255 0 128 / 0.3) 30%,
			rgb(255 200 0 / 0.3) 40%,
			rgb(0 230 160 / 0.3) 50%,
			rgb(0 140 255 / 0.3) 60%,
			rgb(150 70 255 / 0.3) 70%,
			rgb(255 255 255 / 0) 82%
		);
	}

	.shine {
		background: linear-gradient(
			105deg,
			rgb(255 255 255 / 0) 38%,
			rgb(255 255 255 / 0.55) 49%,
			rgb(255 255 255 / 0) 60%
		);
	}
</style>
