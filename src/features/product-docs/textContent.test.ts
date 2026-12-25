import { describe, expect, it } from "vitest";
import { conceptVisualCopy } from "../public-explanation/visualText";
import { getProductDocsCopy, productDocsCopy } from "./textContent";
import { FEATURES, LIFE_SCENARIO } from "./model";

describe("product docs public content", () => {
  it("provides every public feature in English and Japanese", () => {
    for (const locale of ["en", "ja"] as const) {
      const copy = getProductDocsCopy(locale);
      for (const feature of FEATURES) {
        const featureId = feature.id;
        expect(copy.features[featureId].title.length).toBeGreaterThan(0);
        expect(copy.features[featureId].summary.length).toBeGreaterThan(0);
        expect(copy.features[featureId].webStatus.length).toBeGreaterThan(0);
        expect(copy.features[featureId].apiStatus.length).toBeGreaterThan(0);
      }
    }
  });

  it("uses a realistic life scenario across the public explanation", () => {
    expect(LIFE_SCENARIO.report.title).toBe("Course report");
    expect(LIFE_SCENARIO.report.total).toBe("4h total");
    expect(LIFE_SCENARIO.practice.cadence).toBe("Tue / Thu 07:10");
    expect(LIFE_SCENARIO.execution.started).toBe("19:12");
    expect(LIFE_SCENARIO.execution.planned).toBe("Thu 19:00–20:30");
    expect(LIFE_SCENARIO.execution.active).toBe("70m active");
    expect(LIFE_SCENARIO.adjustment.blocked).toContain("capacity");
  });

  it("keeps API evidence tied to the public contract or public repository paths", () => {
    for (const feature of Object.values(FEATURES)) {
      expect(feature.evidence.length).toBeGreaterThan(0);
      for (const evidence of feature.evidence) {
        expect(evidence.href.startsWith("https://github.com/tastile/")).toBe(true);
        expect(evidence.href).not.toContain("/issues/");
      }
    }
  });

  it("keeps Japanese public explanation free of internal implementation jargon", () => {
    const serialized = JSON.stringify({ docs: productDocsCopy.ja, visual: conceptVisualCopy.ja });
    expect(serialized).not.toContain("合成fixture");
    expect(serialized).not.toContain("solver出力");
    expect(serialized).not.toContain("planning primitive");
    expect(serialized).not.toContain("placementからexecutionを作る");
  });

  it("does not expose internal hosts, credentials, or private issue references in public copy", () => {
    const serialized = JSON.stringify(productDocsCopy);
    expect(serialized).not.toMatch(/localhost|127\.0\.0\.1|private repository|internal host/i);
    expect(serialized).not.toContain("TASTILE_WEB_BRIDGE_SECRET");
    expect(serialized).not.toMatch(/#\d{3,}/);
  });
});
