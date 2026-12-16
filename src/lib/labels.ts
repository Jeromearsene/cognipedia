import type { Locale } from "@/i18n/i18n";
import { t } from "@/i18n/i18n";
import type { Family } from "./constants";

// --- Label type definitions ---

/** Labels for the Quiz component. */
export interface QuizLabels {
	next: string;
	results: string;
	correct: string;
	incorrect: string;
}

/** Labels for score submission feedback. */
export interface ScoreLabels {
	submitting: string;
	submitted: string;
	error: string;
}

/** Labels for the recovery code modal. */
export interface RecoveryModalLabels {
	title: string;
	description: string;
	profileHint: string;
	dismiss: string;
	copied: string;
	copy: string;
}

/** Labels for the recovery form. */
export interface RecoveryFormLabels {
	title: string;
	placeholder: string;
	submit: string;
	errorInvalid: string;
	errorNotFound: string;
	success: string;
}

/** Labels for the pseudo editor. */
export interface PseudoEditorLabels {
	save: string;
	saving: string;
	placeholder: string;
	edit: string;
}

/** Labels for the BiasInteractive orchestrator. */
export interface BiasInteractiveLabels {
	situationTitle: string;
	quizTitle: string;
	quiz: QuizLabels;
	score: ScoreLabels;
	recovery: RecoveryModalLabels;
}

/** Labels for the card collection on the profile page. */
export interface CardCollectionLabels {
	title: string;
	/** Contains `{owned}` and `{total}` placeholders. */
	summary: string;
	/** Contains a `{count}` placeholder. */
	holoCount: string;
	filtersLabel: string;
	filters: { all: string; owned: string; locked: string; holo: string };
	rarity: { common: string; rare: string; legendary: string };
	state: { locked: string; owned: string; holo: string };
	lockedHint: string;
	empty: string;
	/** Translated family labels, keyed by family. */
	families: Record<Family, string>;
}

/** Labels for the ProfilePage component. */
export interface ProfilePageLabels {
	notRegistered: string;
	notRegisteredHint: string;
	pseudo: PseudoEditorLabels;
	recoveryCodeLabel: string;
	recoveryHint: string;
	copy: string;
	copied: string;
	progression: string;
	progressionBiases: string;
	totalScore: string;
	completedBiases: string;
	scoreColumn: string;
	noScores: string;
	recoveryForm: RecoveryFormLabels;
	cards: CardCollectionLabels;
}

// --- Label helpers ---

/** Builds all labels needed by the BiasInteractive orchestrator. */
export const getBiasInteractiveLabels = (locale: Locale): BiasInteractiveLabels => ({
	situationTitle: t(locale, "situation.title"),
	quizTitle: t(locale, "quiz.title"),
	quiz: {
		next: t(locale, "quiz.next"),
		results: t(locale, "quiz.results"),
		correct: t(locale, "quiz.correct"),
		incorrect: t(locale, "quiz.incorrect"),
	},
	score: {
		submitting: t(locale, "score.submitting"),
		submitted: t(locale, "score.submitted"),
		error: t(locale, "score.error"),
	},
	recovery: {
		title: t(locale, "recovery.modal.title"),
		description: t(locale, "recovery.modal.description"),
		profileHint: t(locale, "recovery.modal.profile-hint"),
		dismiss: t(locale, "recovery.modal.dismiss"),
		copied: t(locale, "recovery.modal.copied"),
		copy: t(locale, "user.recovery.copy"),
	},
});

/** Builds all labels needed by the card collection. */
export const getCardCollectionLabels = (locale: Locale): CardCollectionLabels => ({
	title: t(locale, "cards.title"),
	summary: t(locale, "cards.summary"),
	holoCount: t(locale, "cards.holo-count"),
	filtersLabel: t(locale, "cards.filters-label"),
	filters: {
		all: t(locale, "cards.filter.all"),
		owned: t(locale, "cards.filter.owned"),
		locked: t(locale, "cards.filter.locked"),
		holo: t(locale, "cards.filter.holo"),
	},
	rarity: {
		common: t(locale, "cards.rarity.common"),
		rare: t(locale, "cards.rarity.rare"),
		legendary: t(locale, "cards.rarity.legendary"),
	},
	state: {
		locked: t(locale, "cards.state.locked"),
		owned: t(locale, "cards.state.owned"),
		holo: t(locale, "cards.state.holo"),
	},
	lockedHint: t(locale, "cards.locked-hint"),
	empty: t(locale, "cards.empty"),
	families: {
		"too-much-information": t(locale, "bias.family.too-much-information"),
		"not-enough-meaning": t(locale, "bias.family.not-enough-meaning"),
		"need-to-act-fast": t(locale, "bias.family.need-to-act-fast"),
		"what-to-remember": t(locale, "bias.family.what-to-remember"),
	},
});

/** Builds all labels needed by the ProfilePage component. */
export const getProfileLabels = (locale: Locale): ProfilePageLabels => ({
	notRegistered: t(locale, "profile.not-registered"),
	notRegisteredHint: t(locale, "profile.not-registered.hint"),
	pseudo: {
		save: t(locale, "profile.pseudo.save"),
		saving: t(locale, "profile.pseudo.saving"),
		placeholder: t(locale, "user.pseudo.placeholder"),
		edit: t(locale, "profile.pseudo.edit"),
	},
	recoveryCodeLabel: t(locale, "profile.recovery-code"),
	recoveryHint: t(locale, "profile.recovery-hint"),
	copy: t(locale, "user.recovery.copy"),
	copied: t(locale, "recovery.modal.copied"),
	progression: t(locale, "profile.progression"),
	progressionBiases: t(locale, "profile.progression.biases"),
	totalScore: t(locale, "profile.total-score"),
	completedBiases: t(locale, "profile.completed-biases"),
	scoreColumn: t(locale, "profile.score-column"),
	noScores: t(locale, "profile.no-scores"),
	recoveryForm: {
		title: t(locale, "recovery.form.title"),
		placeholder: t(locale, "recovery.form.placeholder"),
		submit: t(locale, "recovery.form.submit"),
		errorInvalid: t(locale, "recovery.form.error.invalid"),
		errorNotFound: t(locale, "recovery.form.error.not-found"),
		success: t(locale, "recovery.form.success"),
	},
	cards: getCardCollectionLabels(locale),
});
