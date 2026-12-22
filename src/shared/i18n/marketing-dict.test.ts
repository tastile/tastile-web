import { describe, expect, it } from "vitest";
import { getMarketingDict } from "./marketing-dict";

describe("marketing public scenario copy", () => {
  it("keeps the synthetic execution facts consistent in English and Japanese", () => {
    for (const lang of ["en", "ja"] as const) {
      const serialized = JSON.stringify(getMarketingDict(lang));
      expect(serialized).not.toMatch(/65m active|65分活動|65 minutes|75-minute|75分|19:00–20:15/);
      expect(serialized).toMatch(/70m active|70分活動/);
      expect(serialized).toContain("19:00–20:30");
    }
  });

  it("does not present the future composition as automatic carryover proof", () => {
    for (const lang of ["en", "ja"] as const) {
      const serialized = JSON.stringify(getMarketingDict(lang));
      expect(serialized).toMatch(/not proof of automatic carryover|自動繰越しの証明ではありません/);
    }
  });
});
