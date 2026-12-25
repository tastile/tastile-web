import { renderProductDocsFrame } from "@/features/product-docs/frame";
import { DocsIndexPage } from "@/features/product-docs/ui";
import { getProductDocsCopy } from "@/features/product-docs/textContent";

export const metadata = {
  title: getProductDocsCopy("en").metadata.title,
  description: getProductDocsCopy("en").metadata.description,
};

export default async function DocsPage({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  return await renderProductDocsFrame({
    searchParams,
    children: (locale, copy) => <DocsIndexPage copy={copy} locale={locale} />,
  });
}
