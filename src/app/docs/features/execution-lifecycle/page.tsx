import { getProductDocsCopy } from "@/features/product-docs/textContent";
import { renderProductDocsFrame } from "@/features/product-docs/frame";
import { FeaturePage } from "@/features/product-docs/ui";

const featureId = "execution-lifecycle" as const;
const copy = getProductDocsCopy("en").features[featureId];

export const metadata = { title: `${copy.title} — Tastile`, description: copy.summary };

export default async function ExecutionLifecycleDocsPage({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  return await renderProductDocsFrame({
    searchParams,
    children: (locale, docsCopy) => <FeaturePage featureId={featureId} copy={docsCopy} locale={locale} />,
  });
}
