//#region src/lib/components/scroll-spy-tabs/scroll-utils.ts
var e = "data-overlayscrollbars-viewport", t = (e) => e === document.scrollingElement || e === document.documentElement, n = (e) => t(e) ? 0 : e.getBoundingClientRect().top + e.clientTop, r = (e) => {
	let t = e.parentElement;
	for (; t;) {
		let { overflowY: e } = getComputedStyle(t);
		if (t.hasAttribute("data-overlayscrollbars-viewport") || e === "auto" || e === "scroll") return t;
		t = t.parentElement;
	}
	return document.scrollingElement || document.documentElement;
}, i = (e) => typeof CSS < "u" && typeof CSS.escape == "function" ? CSS.escape(e) : e.replace(/["\\]/g, "\\$&");
//#endregion
export { i as escapeFieldSelector, r as getScrollParent, n as getViewportTop, t as isDocumentScroller, e as overlayViewportAttribute };
