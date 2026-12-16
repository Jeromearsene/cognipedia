import { describe, expect, it } from "vitest";
import { getBiasId } from "./bias-id";

describe("getBiasId", () => {
	it("returns the folder name of a content entry id", () => {
		expect(getBiasId("anchoring/fr")).toBe("anchoring");
		expect(getBiasId("anchoring/en")).toBe("anchoring");
	});

	it("is the same for every language of a bias", () => {
		expect(getBiasId("loss-aversion/fr")).toBe(getBiasId("loss-aversion/en"));
	});
});
