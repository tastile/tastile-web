import { afterEach, describe, expect, it, vi } from "vitest";
import {
  defaultExportFilename,
  downloadBlob,
  filenameFromContentDisposition,
  isDeleteConfirmationMet,
} from "./account-data";

describe("isDeleteConfirmationMet", () => {
  it("accepts only the exact DELETE word", () => {
    expect(isDeleteConfirmationMet("DELETE")).toBe(true);
    expect(isDeleteConfirmationMet("delete")).toBe(false);
    expect(isDeleteConfirmationMet("DELETE ")).toBe(false);
    expect(isDeleteConfirmationMet("Delete")).toBe(false);
    expect(isDeleteConfirmationMet("")).toBe(false);
  });
});

describe("defaultExportFilename", () => {
  it("uses the ISO date", () => {
    expect(defaultExportFilename(new Date("2026-03-04T12:34:56Z"))).toBe(
      "tastile-export-2026-03-04.ndjson",
    );
  });
});

describe("filenameFromContentDisposition", () => {
  it("parses a quoted filename", () => {
    expect(
      filenameFromContentDisposition(
        'attachment; filename="tastile-export-2026-03-04.ndjson"',
      ),
    ).toBe("tastile-export-2026-03-04.ndjson");
  });

  it("parses an unquoted filename", () => {
    expect(filenameFromContentDisposition("attachment; filename=export.ndjson")).toBe(
      "export.ndjson",
    );
  });

  it("returns null when absent or empty", () => {
    expect(filenameFromContentDisposition(null)).toBeNull();
    expect(filenameFromContentDisposition("")).toBeNull();
    expect(filenameFromContentDisposition("attachment")).toBeNull();
  });
});

describe("downloadBlob", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("creates an object URL, clicks an anchor, and revokes the URL", () => {
    const createObjectURL = vi.fn(() => "blob:mock-url");
    const revokeObjectURL = vi.fn();
    vi.stubGlobal("URL", { createObjectURL, revokeObjectURL });
    const click = vi
      .spyOn(HTMLAnchorElement.prototype, "click")
      .mockImplementation(() => {});

    downloadBlob(new Blob(["{}\n"], { type: "application/x-ndjson" }), "export.ndjson");

    expect(createObjectURL).toHaveBeenCalledOnce();
    expect(click).toHaveBeenCalledOnce();
    expect(revokeObjectURL).toHaveBeenCalledWith("blob:mock-url");
  });
});
