"use client";

import { useTranslation } from "@/shared/i18n/use-translation";
import {
  FloatingMenu,
  FloatingMenuContent,
  FloatingMenuItem,
  FloatingMenuLabel,
  FloatingMenuSeparator,
  FloatingMenuTrigger,
} from "@/shared/ui/overlay/FloatingMenu";
import { Button } from "@mantine/core";
import { ChevronUp } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface AccountMenuProps {
  displayName: string;
  avatarUrl: string | null;
  plan: string;
  email: string;
  menuPlacement?: "up" | "down";
}

export function AccountMenu({
  displayName,
  avatarUrl,
  plan,
  email,
  menuPlacement = "down",
}: AccountMenuProps) {
  const { t } = useTranslation();
  const router = useRouter();
  const side = menuPlacement === "up" ? "top" : "bottom";

  async function handleSignOut() {
    router.push("/auth/logout");
  }

  const initials = displayName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <FloatingMenu>
      <FloatingMenuTrigger asChild>
        <Button
          type="button"
          className="shrink-0 inline-flex items-center gap-1.5 rounded-full px-1 focus:outline-none focus-visible:outline-2 focus-visible:outline-[var(--focus-ring-color)] focus-visible:outline-offset-[var(--focus-ring-offset)]"
        >
          {avatarUrl ? (
            <Image
              src={avatarUrl}
              alt={displayName}
              width={28}
              height={28}
              className="block size-7 shrink-0 rounded-full object-cover"
              referrerPolicy="no-referrer"
              unoptimized
            />
          ) : (
            <div className="size-7 shrink-0 rounded-full bg-surface-2 flex items-center justify-center text-xs font-medium text-foreground-muted">
              {initials}
            </div>
          )}
          <ChevronUp
            size={12}
            className="text-foreground-muted transition-transform duration-200 data-[state=open]:rotate-0 data-[state=closed]:rotate-180"
            aria-hidden
          />
        </Button>
      </FloatingMenuTrigger>
      <FloatingMenuContent align="end" side={side} className="w-64">
        <FloatingMenuLabel className="font-normal">
          <div className="flex items-center gap-3">
            {avatarUrl ? (
              <Image
                src={avatarUrl}
                alt={displayName}
                width={40}
                height={40}
                className="block size-10 shrink-0 rounded-full object-cover"
                referrerPolicy="no-referrer"
                unoptimized
              />
            ) : (
              <div className="size-10 shrink-0 rounded-full bg-surface-2 flex items-center justify-center text-sm font-medium text-foreground-muted">
                {initials}
              </div>
            )}
            <div className="min-w-0">
              <p className="text-sm font-medium text-foreground truncate">{displayName}</p>
              <p className="text-xs text-foreground-muted truncate">{email}</p>
            </div>
          </div>
          <div className="mt-2">
            <span
              className={`inline-block text-xs font-medium px-2 py-0.5 rounded-full ${
                plan === "pro" ? "bg-primary/10 text-primary" : "bg-surface-2 text-foreground-muted"
              }`}
            >
              {plan === "pro" ? t("account.subscription.proBadge") : t("account.subscription.freeBadge")}
            </span>
          </div>
        </FloatingMenuLabel>
        <FloatingMenuSeparator />
        <FloatingMenuItem asChild>
          <Link href="/dashboard/preferences/account" className="w-full">
            {t("account.menu.accountSettings")}
          </Link>
        </FloatingMenuItem>
        {/* W06 (2026-09-19 free launch): the previous "Upgrade to Pro" /
            "Billing" menu entry is removed. New paid checkouts are
            disabled (POST /api/stripe/checkout → 410 checkout_disabled),
            so free users have no upgrade path. Existing paid users
            reach the billing portal via /dashboard/preferences/account
            ?tab=subscription — see AccountMenu.billingLink below for
            legacy compatibility. */}
        {plan === "pro" && (
          <FloatingMenuItem asChild>
            <Link href="/dashboard/preferences/account?tab=subscription" className="w-full">
              {t("account.menu.billing")}
            </Link>
          </FloatingMenuItem>
        )}
        <FloatingMenuSeparator />
        <FloatingMenuItem onSelect={handleSignOut} className="text-danger">
          {t("account.menu.signOut")}
        </FloatingMenuItem>
      </FloatingMenuContent>
    </FloatingMenu>
  );
}
