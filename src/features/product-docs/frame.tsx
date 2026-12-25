import { getFooterTranslations, getHeaderTranslations } from "@/shared/i18n/server-translations";
import { resolveMarketingLocale } from "@/shared/i18n/locale/resolve";
import { SiteFooter } from "@/shared/ui/site/Footer";
import { SiteHeader } from "@/shared/ui/site/Header";
import { getProductDocsCopy } from "./textContent";
import { ProductDocsShell } from "./ui";

export async function renderProductDocsFrame({
  searchParams,
  children,
}: {
  searchParams: Promise<{ lang?: string }> | { lang?: string };
  children: (locale: "en" | "ja", copy: ReturnType<typeof getProductDocsCopy>) => React.ReactNode;
}) {
  const resolved = await resolveMarketingLocale({ searchParams });
  const locale = resolved === "ja" ? "ja" : "en";
  const copy = getProductDocsCopy(locale);

  return (
    <ProductDocsShell
      locale={locale}
      copy={copy}
      header={<SiteHeader translations={getHeaderTranslations(resolved)} />}
      footer={<SiteFooter translations={getFooterTranslations(resolved)} locale={resolved} />}
    >
      {children(locale, copy)}
    </ProductDocsShell>
  );
}
