import { describe, expect, it } from "vitest";
import { getProductDocsCopy, productDocsCopy } from "./copy";
import { FEATURES, SHARED_SAMPLE } from "./model";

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

  it("uses one shared sample across the public explanation", () => {
    expect(SHARED_SAMPLE.deadlineTask.title).toBe("Release note draft");
    expect(SHARED_SAMPLE.fixedEvent.title).toBe("Customer call");
    expect(SHARED_SAMPLE.recurring.title).toBe("Review practice");
    expect(SHARED_SAMPLE.disruption.title).toBe("Design review");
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

  it("does not expose internal hosts, credentials, or private issue references in public copy", () => {
    const serialized = JSON.stringify(productDocsCopy);
    expect(serialized).not.toMatch(/localhost|127\.0\.0\.1|private repository|internal host/i);
    expect(serialized).not.toContain("TASTILE_WEB_BRIDGE_SECRET");
    expect(serialized).not.toMatch(/#\d{3,}/);
  });
});
