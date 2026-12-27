export function isPublicSiteBuild(): boolean {
	return process.env.TASTILE_STATIC_SITE === "1";
}
