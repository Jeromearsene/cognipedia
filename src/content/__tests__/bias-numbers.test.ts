import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getAllBiasFiles } from "./bias-content-utils";

/** Reads the collector number straight from a bias file frontmatter. */
const readNumber = (content: string): number => Number(content.match(/^number: (\d+)$/m)?.[1]);

const numbersByBias = new Map<string, Map<string, number>>();
for (const { relativePath, filePath } of getAllBiasFiles()) {
	const [folder, file] = relativePath.split("/");
	const locale = file.replace(".md", "");
	const byLocale = numbersByBias.get(folder) ?? new Map<string, number>();
	byLocale.set(locale, readNumber(readFileSync(filePath, "utf-8")));
	numbersByBias.set(folder, byLocale);
}

describe("bias collector numbers", () => {
	for (const [folder, byLocale] of numbersByBias) {
		it(`${folder} — has the same positive number in every language`, () => {
			const numbers = [...byLocale.values()];

			expect(
				numbers.every((n) => Number.isInteger(n) && n > 0),
				`${folder} must have a positive integer number in every language`,
			).toBe(true);
			expect(new Set(numbers).size, `${folder} must have the same number in every language`).toBe(
				1,
			);
		});
	}

	it("gives every bias a different number", () => {
		const owners = new Map<number, string[]>();
		for (const [folder, byLocale] of numbersByBias) {
			const [number] = byLocale.values();
			owners.set(number, [...(owners.get(number) ?? []), folder]);
		}
		const duplicated = [...owners].filter(([, folders]) => folders.length > 1);

		expect(duplicated, "two biases cannot share a number").toEqual([]);
	});
});
