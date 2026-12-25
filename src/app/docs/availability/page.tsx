import { renderProductDocsFrame } from "@/features/product-docs/frame";
import { DocsAvailabilityPage } from "@/features/product-docs/ui";
import { getProductDocsCopy } from "@/features/product-docs/textContent";

export const metadata = {
  title: `${getProductDocsCopy("en").availability.title} — Tastile`,
  description: getProductDocsCopy("en").availability.lead,
};

export default async function AvailabilityPage({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  return await renderProductDocsFrame({
    searchParams,
    children: (locale, copy) => <DocsAvailabilityPage copy={copy} locale={locale} />,
  });
}
