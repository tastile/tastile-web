import { Menu } from "lucide-react";
import Link from "next/link";
import { isPublicSiteBuild } from "./staticBuild";

interface SiteHeaderMobileNavProps {
  translations: {
    docs: string;
    pricing: string;
    download: string;
    login: string;
    getStarted: string;
    menuTitle: string;
    openMenuAria: string;
  };
  hideAuth?: boolean;
}

export function SiteHeaderMobileNav({ translations, hideAuth }: SiteHeaderMobileNavProps) {
  const publicSite = isPublicSiteBuild();

  return (
    <details className="group relative sm:hidden">
      <summary
        role="button"
        aria-label={translations.openMenuAria}
        className="inline-flex cursor-pointer list-none items-center justify-center rounded-md p-1.5 text-foreground-muted hover:bg-surface-2 hover:text-foreground [&::-webkit-details-marker]:hidden"
      >
        <Menu className="size-5" />
      </summary>
      <div className="absolute right-0 top-10 z-50 w-64 rounded-xl bg-surface-0 p-3 shadow-[0_18px_60px_-28px_rgba(17,18,23,0.32)]">
        <p className="px-3 pb-2 text-caption font-medium uppercase tracking-[0.18em] text-foreground-subtle">
          {translations.menuTitle}
        </p>
        <nav className="flex flex-col gap-1">
          <Link
            href="/docs"
            className="rounded-md px-3 py-2 text-sm text-foreground-muted hover:bg-surface-2 hover:text-foreground"
          >
            {translations.docs}
          </Link>
          <Link
            href="/pricing"
            className="rounded-md px-3 py-2 text-sm text-foreground-muted hover:bg-surface-2 hover:text-foreground"
          >
            {translations.pricing}
          </Link>
          <Link
            href="/download"
            className="rounded-md px-3 py-2 text-sm text-foreground-muted hover:bg-surface-2 hover:text-foreground"
          >
            {translations.download}
          </Link>
          {!hideAuth && !publicSite && (
            <Link
              href="/login"
              className="rounded-md px-3 py-2 text-sm text-foreground-muted hover:bg-surface-2 hover:text-foreground"
            >
              {translations.login}
            </Link>
          )}
          {!hideAuth && (
            <Link
              href="/docs"
              className="mt-2 rounded-full bg-foreground px-4 py-2 text-center text-sm font-medium text-background hover:bg-interactive-hover"
            >
              {translations.getStarted}
            </Link>
          )}
        </nav>
      </div>
    </details>
  );
}
