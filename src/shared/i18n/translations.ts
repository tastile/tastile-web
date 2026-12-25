import type { Locale } from "@/shared/stores/locale-store";
import { activityBar } from "./sections/app/shell/activityBar";
import { common } from "./sections/app/general/shared";
import { floatingHeader } from "./sections/app/shell/floatingHeader";
import { header } from "./sections/app/shell/header";
import { language } from "./sections/app/general/language";
import { languageToggle } from "./sections/app/general/languageToggle";
import { metadata } from "./sections/app/general/metadata";
import { nav } from "./sections/app/general/nav";
import { searchOverlay } from "./sections/app/general/searchOverlay";
import { shell } from "./sections/app/shell/chrome";
import { sideToolPanel } from "./sections/app/shell/sideToolPanel";
import { sidebar } from "./sections/app/shell/sidebar";
import { calendar } from "./sections/features/schedule/calendar";
import { createTile } from "./sections/features/create/tileCreation";
import { dashboard } from "./sections/features/schedule/dashboard";
import { projects } from "./sections/features/manage/projects";
import { promptCenter } from "./sections/features/manage/promptCenter";
import {
  quickCreateEn,
  quickCreateEs,
  quickCreateJa,
  quickCreateKo,
  quickCreateZhCn,
} from "./sections/features/create/quickcreate";
import { schedule } from "./sections/features/schedule/planning";
import { tasks } from "./sections/features/manage/tasks";
import { tiles } from "./sections/features/manage/tiles";
import { timeline } from "./sections/features/schedule/timeline";
import { demoBanner } from "./sections/marketing/demoBanner";
import {
  marketingEn,
  marketingEs,
  marketingJa,
  marketingKo,
  marketingZhCn,
} from "./sections/marketing/siteText";
import {
  marketingLandingEn,
  marketingLandingJa,
} from "./sections/marketing/landingText";
import { account } from "./sections/system/account/identity";
import { app } from "./sections/system/platform/app";
import { auth } from "./sections/system/account/auth";
import { cliAuth } from "./sections/system/account/cliAuth";
import { execution } from "./sections/system/platform/execution";
import { legal } from "./sections/system/platform/legal";
import { notFound } from "./sections/system/platform/notFound";
import { notifications } from "./sections/system/platform/notifications";
import { preferences } from "./sections/system/account/preferences";
import { prompt } from "./sections/system/platform/prompt";
import { securityLock } from "./sections/system/account/securityLock";
import { settings } from "./sections/system/account/settings";

type Dict = Record<string, unknown>;

// Deep-merge plain-object trees so multiple sections can contribute to the
// same namespace (e.g. calendar / tasks / schedule / projects all sit under
// `panels.<name>` in the legacy tree).
function deepMerge(...sources: Dict[]): Dict {
  const out: Dict = {};
  for (const src of sources) {
    if (!src || typeof src !== "object") continue;
    for (const key of Object.keys(src)) {
      const a = out[key];
      const b = src[key];
      if (a && typeof a === "object" && b && typeof b === "object" && !Array.isArray(a) && !Array.isArray(b)) {
        out[key] = deepMerge(a as Dict, b as Dict);
      } else if (b !== undefined) {
        out[key] = b;
      }
    }
  }
  return out;
}

const sections = [
  account,
  app,
  auth,
  calendar,
  cliAuth,
  common,
  dashboard,
  demoBanner,
  execution,
  language,
  legal,
  metadata,
  nav,
  notFound,
  notifications,
  preferences,
  prompt,
  projects,
  schedule,
  searchOverlay,
  securityLock,
  settings,
  shell,
  sidebar,
  sideToolPanel,
  activityBar,
  floatingHeader,
  header,
  languageToggle,
  tasks,
  tiles,
  timeline,
  promptCenter,
] as const;

const localeList = ["en", "ja", "zh-CN", "ko", "es"] as Locale[];

const quickCreate = {
  en: quickCreateEn,
  ja: quickCreateJa,
  "zh-CN": quickCreateZhCn,
  ko: quickCreateKo,
  es: quickCreateEs,
} as const;

const marketing = {
  en: marketingEn,
  ja: marketingJa,
  "zh-CN": marketingZhCn,
  ko: marketingKo,
  es: marketingEs,
} as const;

// landing-page copy only ships for en/ja; other locales fall through to en.
const marketingLanding = {
  en: marketingLandingEn,
  ja: marketingLandingJa,
} as const;

export const translations = Object.fromEntries(
  localeList.map((loc) => {
    const sectionTree = sections.map((s) => s[loc] as Dict);
    const qc = quickCreate[loc] as Dict;
    const mkt = marketing[loc] as Dict;
    // landing-page copy only ships for en/ja; other locales don't carry a
    // marketingLanding block, so consumers fall through to en via the
    // useTranslation() FALLBACK_LOCALE contract.
    const extras: Dict[] = [{ quickCreate: qc }, { marketing: mkt }, { createTile: createTile[loc] as Dict }];
    if ((loc as keyof typeof marketingLanding) in marketingLanding) {
      extras.push({ marketingLanding: marketingLanding[loc as keyof typeof marketingLanding] as Dict });
    }
    return [loc, deepMerge(...sectionTree, ...extras)];
  }),
) as Record<Locale, Record<string, unknown>>;
