import { renderProductDocsFrame } from "@/features/product-docs/frame";
import { DocsSamplePage } from "@/features/product-docs/ui";
import { getProductDocsCopy } from "@/features/product-docs/textContent";

export const metadata = {
  title: `${getProductDocsCopy("en").sample.title} — Tastile`,
  description: getProductDocsCopy("en").sample.lead,
};

export default async function SamplePage({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  return await renderProductDocsFrame({
    searchParams,
    children: (locale, copy) => <DocsSamplePage copy={copy} locale={locale} />,
  });
}
