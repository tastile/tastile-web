import type { Locale } from "@/shared/stores/locale-store";

// Page-level metadata for the public marketing pages. Kept separate from
// the marketing bundle (which is WIP) so download/pricing can move
// independently. Falls through to English for non en/ja locales via the
// translations store.
//
export const metadata = {
	en: {
		metadata: {
			download: {
				title: "Tastile distribution routes",
				description:
					"Current distribution channels and usage conditions for Tastile. Unpublished channels are not presented as available.",
			},
			pricing: {
				title: "Availability — Tastile",
				description: "Public documentation, application access boundaries, distribution, and billing conditions.",
			},
			floatingSchedule: {
				requiredMinutes: "Required time: {minutes} min",
				availableWindow: "Available window: {title}",
			},
		},
	},
	ja: {
		metadata: {
			download: {
				title: "Tastileの配布経路",
				description:
					"Tastileの現在の配布チャネルと利用条件。未公開の経路は提供済みとして案内しません。",
			},
			pricing: {
				title: "提供条件 — Tastile",
				description: "公開ドキュメント、アプリ利用の境界、配布、課金の条件。",
			},
			floatingSchedule: {
				requiredMinutes: "所要時間: {minutes} 分",
				availableWindow: "配置可能な時間枠: {title}",
			},
		},
	},
	"zh-CN": {
		metadata: {
			download: {
				title: "Tastile 分发渠道",
				description:
					"Tastile 当前的分发渠道与使用条件。未公开的渠道不会显示为可用。",
			},
			pricing: {
				title: "使用条件 — Tastile",
				description: "公开文档、应用访问边界、分发和付费条件。",
			},
			floatingSchedule: {
				requiredMinutes: "所需时间：{minutes} 分钟",
				availableWindow: "可用时间段：{title}",
			},
		},
	},
	ko: {
		metadata: {
			download: {
				title: "Tastile 배포 경로",
				description:
					"Tastile의 현재 배포 채널과 이용 조건입니다. 공개되지 않은 채널은 제공 중으로 안내하지 않습니다.",
			},
			pricing: {
				title: "이용 조건 — Tastile",
				description: "공개 문서, 앱 접근 경계, 배포 및 결제 조건입니다.",
			},
			floatingSchedule: {
				requiredMinutes: "필요 시간: {minutes}분",
				availableWindow: "사용 가능한 시간대: {title}",
			},
		},
	},
	es: {
		metadata: {
			download: {
				title: "Rutas de distribución de Tastile",
				description:
					"Canales de distribución y condiciones de uso actuales de Tastile. Los canales no publicados no se muestran como disponibles.",
			},
			pricing: {
				title: "Disponibilidad — Tastile",
				description: "Documentación pública, límites de acceso, distribución y condiciones de facturación.",
			},
			floatingSchedule: {
				requiredMinutes: "Tiempo necesario: {minutes} min",
				availableWindow: "Franja disponible: {title}",
			},
		},
	},
} satisfies Record<Locale, Record<string, unknown>>;
