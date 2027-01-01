import e from "highlight.js/lib/core";
import t from "highlight.js/lib/languages/bash";
import n from "highlight.js/lib/languages/javascript";
import r from "highlight.js/lib/languages/json";
import i from "highlight.js/lib/languages/plaintext";
import a from "highlight.js/lib/languages/python";
import o from "highlight.js/lib/languages/shell";
import s from "highlight.js/lib/languages/yaml";
//#region src/lib/components/highlight-code/highlighter.ts
var c = {
	bash: t,
	javascript: n,
	json: r,
	plaintext: i,
	python: a,
	shell: o,
	yaml: s
}, l = !1, u = () => (l || (l = !0, Object.entries(c).forEach(([t, n]) => {
	e.registerLanguage(t, n);
})), e), d = null, f = null, p = () => d, m = () => (f ||= import("highlight.js").then((e) => (d = e.default, e.default)).catch((e) => {
	throw f = null, e;
}), f), h = /* @__PURE__ */ new Set(), g = (e) => {
	h.has(e) || (h.add(e), console.warn(`The language "${e}" you specified could not be found.`));
};
//#endregion
export { u as getCommonHighlighter, p as getFullHighlighter, m as loadFullHighlighter, g as warnUnknownLanguage };
