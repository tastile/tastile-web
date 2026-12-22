import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ApiReferencePage } from "./api-reference";

const spec = {
  info: { title: "Tastile v1 API", version: "1.0.0" },
  paths: {
    "/v1/tiles": {
      post: {
        operationId: "create_tile",
        summary: "Create a tile.",
        tags: ["Commands"],
        requestBody: {
          required: true,
          content: { "application/json": { schema: { $ref: "#/components/schemas/CreateTileRequest" } } },
        },
        responses: {
          "200": { content: { "application/json": { schema: { $ref: "#/components/schemas/CommandResponse" } } } },
        },
      },
    },
  },
  components: {
    schemas: {
      CreateTileRequest: { type: "object", required: ["title"], properties: { title: { type: "string" } } },
    },
  },
};

describe("ApiReferencePage", () => {
  it("renders the contract server-side without depending on an external documentation script", () => {
    const { container } = render(<ApiReferencePage spec={spec} locale="en" />);
    expect(screen.getByRole("heading", { name: "Tastile v1 API contracts" })).toBeInTheDocument();
    expect(screen.getByText("/v1/tiles")).toBeInTheDocument();
    expect(screen.getAllByText(/CreateTileRequest/).length).toBeGreaterThan(0);
    expect(screen.getByText(/200 CommandResponse/)).toBeInTheDocument();
    expect(container.innerHTML).not.toContain("cdn.jsdelivr.net");
    expect(container.innerHTML).not.toContain("<script");
  });

  it("uses Japanese public copy without treating the contract as service availability", () => {
    render(<ApiReferencePage spec={spec} locale="ja" />);
    expect(screen.getByRole("heading", { name: "Tastile v1 API契約" })).toBeInTheDocument();
    expect(screen.getByText(/サービス稼働や登録可否の証明ではありません/)).toBeInTheDocument();
  });
});
