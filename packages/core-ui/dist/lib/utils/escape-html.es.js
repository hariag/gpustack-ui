//#region src/lib/utils/escape-html.ts
var e = {
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
}, t = (t) => String(t ?? "").replace(/[&<>"']/g, (t) => e[t] ?? t);
//#endregion
export { t as escapeHtml };
