import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ApiReferencePage } from "@/features/product-docs/api-reference";
import { renderProductDocsFrame } from "@/features/product-docs/frame";

export const metadata = {
  title: "Tastile v1 API reference",
  description: "Server-rendered public reference for the canonical Tastile v1 OpenAPI contract.",
};

export default async function ApiDocsPage({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  const specText = await readFile(join(process.cwd(), "openapi.json"), "utf8");
  const spec = JSON.parse(specText) as Parameters<typeof ApiReferencePage>[0]["spec"];
  return await renderProductDocsFrame({
    searchParams,
    children: (locale) => <ApiReferencePage spec={spec} locale={locale} />,
  });
}
