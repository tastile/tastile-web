/** @vitest-environment jsdom */

import "@testing-library/jest-dom/vitest";
import { fireEvent, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { renderWithMantine } from "@/test/render-with-mantine";
import { useLocaleStore } from "@/shared/stores/locale-store";
import { AccountDataSection } from "./AccountDataSection";

const fetchMock = vi.fn();

function jsonResponse(status: number, body: unknown = {}): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });
}

beforeEach(() => {
  useLocaleStore.setState({ locale: "en" });
  fetchMock.mockReset();
  vi.stubGlobal("fetch", fetchMock);
  vi.stubGlobal("URL", {
    createObjectURL: vi.fn(() => "blob:mock-url"),
    revokeObjectURL: vi.fn(),
  });
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("AccountDataSection", () => {
  it("downloads the export when the request succeeds", async () => {
    fetchMock.mockResolvedValueOnce(
      new Response('{"table":"v1_tile","row":{}}\n', {
        status: 200,
        headers: {
          "content-type": "application/x-ndjson",
          "content-disposition": 'attachment; filename="tastile-export-2026-03-04.ndjson"',
        },
      }),
    );
    renderWithMantine(<AccountDataSection />);

    fireEvent.click(screen.getByRole("button", { name: /download data export/i }));

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledWith(
        "/api/account/export",
        expect.objectContaining({ credentials: "same-origin" }),
      );
    });
    await waitFor(() => {
      expect(screen.getByText(/export has been downloaded/i)).toBeInTheDocument();
    });
  });

  it("shows an error notice when the export fails", async () => {
    fetchMock.mockResolvedValueOnce(jsonResponse(500));
    renderWithMantine(<AccountDataSection />);

    fireEvent.click(screen.getByRole("button", { name: /download data export/i }));

    await waitFor(() => {
      expect(screen.getByText(/could not download the data export/i)).toBeInTheDocument();
    });
  });

  it("keeps the delete confirm disabled until DELETE is typed", async () => {
    renderWithMantine(<AccountDataSection />);

    fireEvent.click(screen.getByRole("button", { name: /^delete account$/i }));
    const confirmButton = await screen.findByTestId("account-delete-confirm-button");
    expect(confirmButton).toBeDisabled();

    fireEvent.change(screen.getByTestId("account-delete-confirm-input"), {
      target: { value: "delete" },
    });
    expect(confirmButton).toBeDisabled();

    fireEvent.change(screen.getByTestId("account-delete-confirm-input"), {
      target: { value: "DELETE" },
    });
    expect(confirmButton).toBeEnabled();
  });

  it("calls the delete endpoint and notifies on success", async () => {
    fetchMock.mockResolvedValueOnce(jsonResponse(200, { deleted_at: "2026-03-04T00:00:00Z" }));
    const onDeleted = vi.fn();
    renderWithMantine(<AccountDataSection onDeleted={onDeleted} />);

    fireEvent.click(screen.getByRole("button", { name: /^delete account$/i }));
    fireEvent.change(await screen.findByTestId("account-delete-confirm-input"), {
      target: { value: "DELETE" },
    });
    fireEvent.click(screen.getByTestId("account-delete-confirm-button"));

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledWith(
        "/api/account/delete",
        expect.objectContaining({ method: "DELETE" }),
      );
      expect(onDeleted).toHaveBeenCalledOnce();
    });
  });

  it("shows an error inside the modal when deletion fails", async () => {
    fetchMock.mockResolvedValueOnce(jsonResponse(500));
    const onDeleted = vi.fn();
    renderWithMantine(<AccountDataSection onDeleted={onDeleted} />);

    fireEvent.click(screen.getByRole("button", { name: /^delete account$/i }));
    fireEvent.change(await screen.findByTestId("account-delete-confirm-input"), {
      target: { value: "DELETE" },
    });
    fireEvent.click(screen.getByTestId("account-delete-confirm-button"));

    await waitFor(() => {
      expect(screen.getByText(/could not delete the account/i)).toBeInTheDocument();
    });
    expect(onDeleted).not.toHaveBeenCalled();
  });
});
