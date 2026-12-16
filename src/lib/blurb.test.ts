import { describe, expect, it } from "vitest";
import { extractBlurb } from "./blurb";

describe("extractBlurb", () => {
	it("returns the first paragraph of the first section", () => {
		const body = "## Définition\n\nPremière phrase.\n\n## Mécanisme\n\nAutre chose.";

		expect(extractBlurb(body)).toBe("Première phrase.");
	});

	it("keeps only the first paragraph of the section", () => {
		const body = "## Definition\n\nFirst paragraph.\n\nSecond paragraph.\n\n## Mechanism\n\nMore.";

		expect(extractBlurb(body)).toBe("First paragraph.");
	});

	it("joins wrapped lines and strips markdown", () => {
		const body =
			"## Definition\n\nA **bold** claim from [a source](https://example.com)\nwrapped on two `lines`.";

		expect(extractBlurb(body)).toBe("A bold claim from a source wrapped on two lines.");
	});

	it("returns an empty string without a section", () => {
		expect(extractBlurb("Just text, no heading.")).toBe("");
		expect(extractBlurb(undefined)).toBe("");
	});
});
