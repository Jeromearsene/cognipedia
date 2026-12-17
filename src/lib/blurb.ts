/** Removes the markdown syntax that would be shown as-is in plain text. */
const stripMarkdown = (text: string): string =>
	text
		.replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1")
		.replace(/[*_`]/g, "")
		.replace(/\s+/g, " ")
		.trim();

/**
 * Extracts a short plain-text blurb from a bias markdown body:
 * the first paragraph of the first `##` section (the definition).
 * Returns an empty string when the body has no such section.
 */
export const extractBlurb = (body: string | undefined): string => {
	if (!body) return "";

	const section = body.match(/^##[ \t]+.*\n+([\s\S]*?)(?=\n##[ \t]|(?![\s\S]))/m);
	if (!section) return "";

	const firstParagraph = section[1].split(/\n\s*\n/)[0] ?? "";
	return stripMarkdown(firstParagraph);
};
