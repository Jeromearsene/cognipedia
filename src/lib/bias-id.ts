/**
 * Language-independent identifier of a bias: the name of its content folder.
 *
 * Entry ids of the biases collection look like "anchoring/fr" and "anchoring/en":
 * both belong to the bias "anchoring". Scores and cards are linked to this id,
 * never to the localized slug (which differs between languages, e.g. "ancrage").
 */
export const getBiasId = (entryId: string): string => entryId.split("/")[0];
