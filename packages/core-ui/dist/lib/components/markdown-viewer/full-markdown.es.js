import e from "../highlight-code/index.es.js";
/* empty css         */
import { escapeBrackets as t, escapeDollarNumber as n, escapeMhchem as r } from "./utils.es.js";
import { useMemo as i } from "react";
import { jsx as a } from "react/jsx-runtime";
import o from "styled-components";
import { sanitizeUrl as s } from "@braintree/sanitize-url";
import c from "react-markdown";
import l from "rehype-katex";
import u from "remark-breaks";
import d from "remark-gfm";
import f from "remark-math";
//#region src/lib/components/markdown-viewer/full-markdown.tsx
var p = o.div.attrs(() => ({ className: "markdown-viewer" }))``, m = (t) => {
	let { children: n, className: r, node: i, theme: o, ...s } = t, c = /language-(\w+)/.exec(r || "");
	return c ? /* @__PURE__ */ a(e, {
		code: n,
		lang: c[1],
		theme: o
	}) : /* @__PURE__ */ a("code", {
		...s,
		className: r,
		children: n
	});
}, h = ({ content: e, theme: o }) => {
	let h = i(() => r(t(n(e))), [e]);
	return /* @__PURE__ */ a(p, { children: /* @__PURE__ */ a(c, {
		remarkPlugins: [
			[f],
			d,
			u
		],
		rehypePlugins: [l],
		components: {
			code(e) {
				return /* @__PURE__ */ a(m, {
					...e,
					theme: o
				});
			},
			a: ({ href: e, children: t, ...n }) => /* @__PURE__ */ a("a", {
				href: s(e),
				...n,
				target: "_blank",
				rel: "noopener noreferrer",
				children: t
			})
		},
		children: h
	}) });
};
//#endregion
export { h as default };
