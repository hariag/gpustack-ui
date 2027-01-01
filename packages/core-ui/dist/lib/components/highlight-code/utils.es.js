//#region src/lib/components/highlight-code/utils.ts
function e(e) {
	return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;");
}
//#endregion
export { e as escapeHtml };
