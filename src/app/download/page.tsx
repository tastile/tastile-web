import { getTranslation } from "@/shared/i18n/get-translation";
import {
	getFooterTranslations,
	getHeaderTranslations,
} from "@/shared/i18n/server-translations";
import type { Locale } from "@/shared/stores/locale-store";
import { SiteFooter } from "@/shared/ui/site/Footer";
import { SiteHeader } from "@/shared/ui/site/Header";
import { TastileLogo } from "@/shared/ui/site/TastileLogo";
import { isPublicSiteBuild } from "@/shared/ui/site/staticBuild";
import { Badge, Button } from "@mantine/core";
import { ArrowUpRight } from "lucide-react";

export const metadata = {
	title: getTranslation("en", "metadata.download.title"),
	description: getTranslation("en", "metadata.download.description"),
};

const SUPPORTED_LANGS = [
	"en",
	"ja",
	"zh-CN",
	"ko",
	"es",
] as const satisfies readonly Locale[];

type Lang = (typeof SUPPORTED_LANGS)[number];

// NF04-W06 (tastile-web#257): the distribution page lists every release
// channel — Web app, Desktop via Microsoft Store, CLI via GitHub Releases,
// and Android via Google Play — plus the privacy policy. Store / Play
// listing URLs are not live yet (desktop#62 / store review pending), so
// they are env-configured; unset channels render a "Coming soon" badge
// instead of a dead link. The CLI releases page is a stable public URL.
//
// The legacy Windows installer path (`/api/download/windows`,
// `TASTILE_DESKTOP_MANIFEST_URL`) is intentionally not linked here: NF04
// distribution goes through the Store / GitHub Releases channels only —
// installers must not be proxied through the Tunnel/API (see tastile-root
// issue NF04-W06 acceptance criteria).
const CLI_RELEASES_URL = "https://github.com/tastile/tastile-cli/releases";

function storeUrl(): string {
	return process.env.NEXT_PUBLIC_TASTILE_STORE_URL?.trim() ?? "";
}

function androidUrl(): string {
	return process.env.NEXT_PUBLIC_TASTILE_ANDROID_URL?.trim() ?? "";
}

const COPY: Record<
	Lang,
	{
		title: string;
		body: string;
		cta: string;
		channelsHeading: string;
		privacyNote: string;
		privacyLink: string;
		comingSoon: string;
		channels: Record<
			"web" | "desktop" | "cli" | "android",
			{
				name: string;
				description: string;
				publicDescription?: string;
				publicAction?: string;
				action: string;
			}
		>;
	}
> = {
	en: {
		title: "Get Tastile",
		body: "Distribution channels are shown only when their current route is valid. Application access can depend on invitation or capacity conditions.",
		cta: "Check availability",
		channelsHeading: "Download channels",
		privacyNote:
			"Tastile only requests the permissions each platform requires. See our",
		privacyLink: "privacy policy",
		comingSoon: "Coming soon",
		channels: {
			web: {
				name: "Web app",
				description:
					"The browser surface. Availability depends on current sign-up and access conditions.",
				publicDescription:
					"The Web app is not generally available. Access may depend on invitation or capacity conditions.",
				publicAction: "Check availability",
				action: "Open app",
			},
			desktop: {
				name: "Desktop for Windows",
				description:
					"Windows distribution is planned through Microsoft Store. The store link appears only when published.",
				action: "Microsoft Store",
			},
			cli: {
				name: "CLI",
				description:
					"Command-line client and release information for scripts and CI. See GitHub Releases for current publication status.",
				action: "GitHub Releases",
			},
			android: {
				name: "Android",
				description:
					"Android distribution is in preparation. The Google Play link appears only when published.",
				action: "Google Play",
			},
		},
	},
	ja: {
		title: "Tastile を入手",
		body: "現在有効な配布経路だけを案内します。アプリ利用は招待または人数上限の条件に従います。",
		cta: "提供条件を見る",
		channelsHeading: "ダウンロードチャネル",
		privacyNote: "Tastile が要求するのは各プラットフォームに必要な権限のみです。詳しくは",
		privacyLink: "プライバシーポリシー",
		comingSoon: "近日公開",
		channels: {
			web: {
				name: "Web アプリ",
				description:
					"ブラウザで利用する surface です。利用可否は現在の登録・アクセス条件に従います。",
				publicDescription:
					"Web アプリは一般提供していません。利用には招待または人数上限の条件がある場合があります。",
				publicAction: "提供状況を確認",
				action: "アプリを開く",
			},
			desktop: {
				name: "Desktop（Windows）",
				description:
					"Windows 向け配布は Microsoft Store を予定しています。公開された場合だけストアリンクを表示します。",
				action: "Microsoft Store",
			},
			cli: {
				name: "CLI",
				description:
					"スクリプトや CI 向けのコマンドラインクライアントとリリース情報です。現在の公開状況は GitHub Releases で確認してください。",
				action: "GitHub Releases",
			},
			android: {
				name: "Android",
				description:
					"Android 配布は準備中です。公開された場合だけ Google Play へのリンクを表示します。",
				action: "Google Play",
			},
		},
	},
	"zh-CN": {
		title: "获取 Tastile",
		body: "仅显示当前有效的分发渠道。应用访问可能受邀请或容量条件限制。",
		cta: "查看使用条件",
		channelsHeading: "下载渠道",
		privacyNote: "Tastile 仅申请各平台所需的权限。详见我们的",
		privacyLink: "隐私政策",
		comingSoon: "即将推出",
		channels: {
			web: {
				name: "网页应用",
				description: "浏览器界面。是否可用取决于当前注册与访问条件。",
				publicDescription: "网页应用尚未面向公众普遍提供。访问可能受邀请或容量条件限制。",
				publicAction: "查看可用性",
				action: "打开应用",
			},
			desktop: {
				name: "Windows 桌面版",
				description:
					"Windows 版本计划通过 Microsoft Store 分发。只有发布后才会显示商店链接。",
				action: "Microsoft Store",
			},
			cli: {
				name: "CLI",
				description: "适用于脚本与 CI 的命令行客户端和发布信息。请在 GitHub Releases 查看当前发布状态。",
				action: "GitHub Releases",
			},
			android: {
				name: "Android",
				description: "Android 分发正在准备中。只有发布后才会显示 Google Play 链接。",
				action: "Google Play",
			},
		},
	},
	ko: {
		title: "Tastile 받기",
		body: "현재 유효한 배포 경로만 안내합니다. 앱 접근은 초대 또는 인원 조건에 따를 수 있습니다.",
		cta: "이용 조건 보기",
		channelsHeading: "다운로드 채널",
		privacyNote: "Tastile은 각 플랫폼에 필요한 권한만 요청합니다. 자세한 내용은",
		privacyLink: "개인정보 처리방침",
		comingSoon: "출시 예정",
		channels: {
			web: {
				name: "웹 앱",
				description: "브라우저 surface입니다. 이용 가능 여부는 현재 가입 및 접근 조건을 따릅니다.",
				publicDescription: "웹 앱은 현재 일반 공개되지 않았습니다. 초대 또는 인원 조건이 적용될 수 있습니다.",
				publicAction: "이용 가능 여부 확인",
				action: "앱 열기",
			},
			desktop: {
				name: "Windows 데스크톱",
				description:
					"Windows 배포는 Microsoft Store를 통해 준비 중입니다. 공개된 경우에만 스토어 링크를 표시합니다.",
				action: "Microsoft Store",
			},
			cli: {
				name: "CLI",
				description: "스크립트와 CI용 커맨드라인 클라이언트 및 릴리스 정보입니다. 현재 공개 상태는 GitHub Releases에서 확인하세요.",
				action: "GitHub Releases",
			},
			android: {
				name: "Android",
				description: "Android 배포는 준비 중입니다. 공개된 경우에만 Google Play 링크를 표시합니다.",
				action: "Google Play",
			},
		},
	},
	es: {
		title: "Obtener Tastile",
		body: "Solo se muestran canales de distribución actualmente válidos. El acceso puede depender de invitaciones o capacidad.",
		cta: "Ver disponibilidad",
		channelsHeading: "Canales de descarga",
		privacyNote:
			"Tastile solo solicita los permisos que cada plataforma requiere. Consulta nuestra",
		privacyLink: "política de privacidad",
		comingSoon: "Próximamente",
		channels: {
			web: {
				name: "Aplicación web",
				description:
					"La superficie de navegador. La disponibilidad depende de las condiciones actuales de registro y acceso.",
				publicDescription:
					"La aplicación web no está disponible de forma general. El acceso puede depender de invitación o capacidad.",
				publicAction: "Ver disponibilidad",
				action: "Abrir app",
			},
			desktop: {
				name: "Desktop para Windows",
				description:
					"La distribución para Windows está prevista mediante Microsoft Store. El enlace aparecerá solo cuando esté publicado.",
				action: "Microsoft Store",
			},
			cli: {
				name: "CLI",
				description:
					"Cliente de línea de comandos e información de lanzamientos para scripts y CI. Consulta GitHub Releases para conocer el estado de publicación.",
				action: "GitHub Releases",
			},
			android: {
				name: "Android",
				description:
					"La distribución de Android está en preparación. El enlace de Google Play aparecerá solo cuando esté publicado.",
				action: "Google Play",
			},
		},
	},
};

type ChannelKey = keyof (typeof COPY)["en"]["channels"];

function channelHref(key: ChannelKey, publicSite: boolean): string | null {
	switch (key) {
		case "web":
			return publicSite ? "/docs/availability" : "/login";
		case "desktop": {
			const url = storeUrl();
			return url || null;
		}
		case "cli":
			return CLI_RELEASES_URL;
		case "android": {
			const url = androidUrl();
			return url || null;
		}
	}
}

const CHANNEL_ORDER: readonly ChannelKey[] = ["web", "desktop", "cli", "android"];

function DistributionChannels({
	copy,
}: {
	copy: (typeof COPY)[Lang];
}) {
	const publicSite = isPublicSiteBuild();

	return (
		<section className="mt-16" aria-labelledby="download-channels">
			<h2
				id="download-channels"
				className="text-2xl font-[510] tracking-[-0.02em] text-foreground"
			>
				{copy.channelsHeading}
			</h2>
			<ul className="mt-6 grid gap-4 sm:grid-cols-2">
				{CHANNEL_ORDER.map((key) => {
					const channel = copy.channels[key];
					const href = channelHref(key, publicSite);
					return (
						<li
							key={key}
							className="rounded-2xl border border-border bg-surface-1 p-5"
						>
							<div className="flex items-start justify-between gap-3">
								<h3 className="text-base font-[590] text-foreground">
									{channel.name}
								</h3>
								{href ? null : (
									<Badge variant="light" color="gray" radius="xl">
										{copy.comingSoon}
									</Badge>
								)}
							</div>
							<p className="mt-2 text-sm text-foreground-muted">
								{publicSite && channel.publicDescription
									? channel.publicDescription
									: channel.description}
							</p>
							{href ? (
								<Button
									variant="subtle"
									radius="xl"
									rightSection={<ArrowUpRight size={14} />}
									component="a"
									href={href}
									target={href.startsWith("http") ? "_blank" : undefined}
									rel={
										href.startsWith("http")
											? "noopener noreferrer"
											: undefined
									}
									className="mt-4 px-0 text-sm font-medium text-foreground"
								>
									{publicSite && channel.publicAction
										? channel.publicAction
										: channel.action}
								</Button>
							) : null}
						</li>
					);
				})}
			</ul>
		</section>
	);
}

export default async function DownloadPage({
	searchParams,
}: {
	searchParams: Promise<{ lang?: string }>;
}) {
	const params = await searchParams;
	const requested = params.lang;
	const lang: Locale = (SUPPORTED_LANGS as readonly string[]).includes(
		requested ?? "",
	)
		? (requested as Locale)
		: "en";
	const copy = COPY[lang as Lang];

	return (
		<div className="min-h-dvh bg-background flex flex-col">
			<SiteHeader translations={getHeaderTranslations(lang)} />
			<main className="flex-1">
				<div className="layout-shell max-w-4xl py-20">
					<div>
						<div className="flex items-center gap-4">
							<TastileLogo className="h-10 w-auto text-foreground" />
							<h1 className="text-4xl font-[510] tracking-[-0.03em] text-foreground">
								{copy.title}
							</h1>
						</div>
						<p className="mt-4 text-lg text-foreground-muted">{copy.body}</p>
					</div>

					<div className="mt-12">
						<Button
							variant="outline"
							radius="xl"
							rightSection={<ArrowUpRight size={16} />}
							component="a"
							href="/docs/availability"
							className="inline-block rounded-full bg-surface-1 px-6 py-2 text-sm font-medium text-foreground hover:bg-surface-2"
						>
							{copy.cta}
						</Button>
					</div>

					<DistributionChannels copy={copy} />

					<p className="mt-12 text-sm text-foreground-muted">
						{copy.privacyNote}{" "}
						<a href="/privacy" className="text-foreground underline">
							{copy.privacyLink}
						</a>
						.
					</p>
				</div>
			</main>
			<SiteFooter translations={getFooterTranslations(lang)} locale={lang} />
		</div>
	);
}
