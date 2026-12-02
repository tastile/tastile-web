// Pure helpers for the account data-export / account-delete surface
// (web#82). Kept free of React and fetch so they stay unit-testable.

/** Literal the user must type to arm the account-deletion confirm. */
const DELETE_CONFIRM_WORD = "DELETE";

export function isDeleteConfirmationMet(input: string): boolean {
  return input === DELETE_CONFIRM_WORD;
}

/** Client-side fallback filename when the export response omits one. */
export function defaultExportFilename(now: Date = new Date()): string {
  return `tastile-export-${now.toISOString().slice(0, 10)}.ndjson`;
}

/** Extracts `filename="..."` from a Content-Disposition header, if present. */
export function filenameFromContentDisposition(header: string | null): string | null {
  if (!header) return null;
  const match = /filename="?([^";]+)"?/i.exec(header);
  const name = match?.[1]?.trim();
  return name ? name : null;
}

/** Triggers a browser download for an already-fetched blob. */
export function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  try {
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = filename;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
  } finally {
    URL.revokeObjectURL(url);
  }
}
