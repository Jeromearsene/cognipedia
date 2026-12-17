import type { Locale } from "@/i18n/i18n";
import { m } from "@/paraglide/messages";
import type { Family } from "./constants";

// --- Label type definitions ---

/** Labels for the Quiz component. */
export interface QuizLabels {
	next: string;
	results: string;
	correct: string;
	incorrect: string;
	/** Screen-reader text for the ✓ on the right answer. */
	correctMark: string;
	/** Screen-reader text for the ✗ on the user's wrong answer. */
	wrongMark: string;
	/** Progress template with `{current}` and `{total}` placeholders. */
	progress: string;
	/** Running score template with `{score}` and `{total}` placeholders. */
	runningScore: string;
	scoreLabel: string;
	retry: string;
	resultPerfect: string;
	resultGood: string;
	resultRetry: string;
}

/** Fills `{name}` placeholders of a label template (islands can't receive message functions). */
export const fillLabel = (template: string, values: Record<string, string | number>): string =>
	Object.entries(values).reduce(
		(text, [key, value]) => text.replaceAll(`{${key}}`, String(value)),
		template,
	);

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
	/** Text of the link to the profile page inside the hint. */
	profileLink: string;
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
	error: string;
}

/** Labels for the Situation component. */
export interface SituationLabels {
	revealLabel: string;
	correctMark: string;
	wrongMark: string;
}

/** Labels for the BiasInteractive orchestrator. */
export interface BiasInteractiveLabels {
	situationTitle: string;
	situation: SituationLabels;
	quizTitle: string;
	quiz: QuizLabels;
	score: ScoreLabels;
	recovery: RecoveryModalLabels;
}

/** Labels for the card collection. The summary and holo count are Paraglide messages called by the component. */
export interface CardCollectionLabels {
	title: string;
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
	totalScore: string;
	completedBiases: string;
	biasColumn: string;
	scoreColumn: string;
	noScores: string;
	recoveryForm: RecoveryFormLabels;
	cards: CardCollectionLabels;
}

// --- Label helpers ---

/** Builds all labels needed by the BiasInteractive orchestrator. */
export const getBiasInteractiveLabels = (locale: Locale): BiasInteractiveLabels => ({
	situationTitle: m.situation_title({}, { locale }),
	situation: {
		revealLabel: m.situation_reveal({}, { locale }),
		correctMark: m.answer_correct_mark({}, { locale }),
		wrongMark: m.answer_wrong_mark({}, { locale }),
	},
	quizTitle: m.quiz_title({}, { locale }),
	quiz: {
		next: m.quiz_next({}, { locale }),
		results: m.quiz_results({}, { locale }),
		correct: m.quiz_correct({}, { locale }),
		incorrect: m.quiz_incorrect({}, { locale }),
		correctMark: m.answer_correct_mark({}, { locale }),
		wrongMark: m.answer_wrong_mark({}, { locale }),
		progress: m.quiz_progress({ current: "{current}", total: "{total}" }, { locale }),
		runningScore: m.quiz_score({ score: "{score}", total: "{total}" }, { locale }),
		scoreLabel: m.quiz_score_label({}, { locale }),
		retry: m.quiz_retry({}, { locale }),
		resultPerfect: m.quiz_result_perfect({}, { locale }),
		resultGood: m.quiz_result_good({}, { locale }),
		resultRetry: m.quiz_result_retry({}, { locale }),
	},
	score: {
		submitting: m.score_submitting({}, { locale }),
		submitted: m.score_submitted({}, { locale }),
		error: m.score_error({}, { locale }),
	},
	recovery: {
		title: m.recovery_modal_title({}, { locale }),
		description: m.recovery_modal_description({}, { locale }),
		profileHint: m.recovery_modal_profile_hint({}, { locale }),
		profileLink: m.nav_profile({}, { locale }),
		dismiss: m.recovery_modal_dismiss({}, { locale }),
		copied: m.recovery_modal_copied({}, { locale }),
		copy: m.user_recovery_copy({}, { locale }),
	},
});

/** Builds all labels needed by the card collection. */
export const getCardCollectionLabels = (locale: Locale): CardCollectionLabels => ({
	title: m.cards_title({}, { locale }),
	filtersLabel: m.cards_filters_label({}, { locale }),
	filters: {
		all: m.cards_filter_all({}, { locale }),
		owned: m.cards_filter_owned({}, { locale }),
		locked: m.cards_filter_locked({}, { locale }),
		holo: m.cards_filter_holo({}, { locale }),
	},
	rarity: {
		common: m.cards_rarity_common({}, { locale }),
		rare: m.cards_rarity_rare({}, { locale }),
		legendary: m.cards_rarity_legendary({}, { locale }),
	},
	state: {
		locked: m.cards_state_locked({}, { locale }),
		owned: m.cards_state_owned({}, { locale }),
		holo: m.cards_state_holo({}, { locale }),
	},
	lockedHint: m.cards_locked_hint({}, { locale }),
	empty: m.cards_empty({}, { locale }),
	families: {
		"too-much-information": m.bias_family_too_much_information({}, { locale }),
		"not-enough-meaning": m.bias_family_not_enough_meaning({}, { locale }),
		"need-to-act-fast": m.bias_family_need_to_act_fast({}, { locale }),
		"what-to-remember": m.bias_family_what_to_remember({}, { locale }),
	},
});

/** Builds all labels needed by the ProfilePage component. */
export const getProfileLabels = (locale: Locale): ProfilePageLabels => ({
	notRegistered: m.profile_not_registered({}, { locale }),
	notRegisteredHint: m.profile_not_registered_hint({}, { locale }),
	pseudo: {
		save: m.profile_pseudo_save({}, { locale }),
		saving: m.profile_pseudo_saving({}, { locale }),
		placeholder: m.user_pseudo_placeholder({}, { locale }),
		edit: m.profile_pseudo_edit({}, { locale }),
		error: m.profile_pseudo_error({}, { locale }),
	},
	recoveryCodeLabel: m.profile_recovery_code({}, { locale }),
	recoveryHint: m.profile_recovery_hint({}, { locale }),
	copy: m.user_recovery_copy({}, { locale }),
	copied: m.recovery_modal_copied({}, { locale }),
	progression: m.profile_progression({}, { locale }),
	totalScore: m.profile_total_score({}, { locale }),
	completedBiases: m.profile_completed_biases({}, { locale }),
	biasColumn: m.profile_bias_column({}, { locale }),
	scoreColumn: m.profile_score_column({}, { locale }),
	noScores: m.profile_no_scores({}, { locale }),
	recoveryForm: {
		title: m.recovery_form_title({}, { locale }),
		placeholder: m.recovery_form_placeholder({}, { locale }),
		submit: m.recovery_form_submit({}, { locale }),
		errorInvalid: m.recovery_form_error_invalid({}, { locale }),
		errorNotFound: m.recovery_form_error_not_found({}, { locale }),
		success: m.recovery_form_success({}, { locale }),
	},
	cards: getCardCollectionLabels(locale),
});
