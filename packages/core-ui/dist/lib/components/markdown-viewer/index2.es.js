import e from "../highlight-code/index.es.js";
/* empty css         */
import { unescape as t } from "lodash";
import n, { Fragment as r, useCallback as i, useEffect as a } from "react";
import { Fragment as o, jsx as s, jsxs as c } from "react/jsx-runtime";
import { Checkbox as l, Image as u, Typography as d } from "antd";
import { EyeOutlined as f } from "@ant-design/icons";
import { sanitizeUrl as p } from "@braintree/sanitize-url";
import m from "dompurify";
import { marked as h } from "marked";
//#region src/lib/components/markdown-viewer/index.tsx
var { Text: g, Link: _, Paragraph: v } = d, y = {
	FORBID_TAGS: [
		"meta",
		"style",
		"script",
		"iframe"
	],
	FORBID_ATTR: [
		"onerror",
		"onclick",
		"onload",
		"style",
		"autoplay"
	]
}, b = (e) => m?.sanitize?.(e, y), x = n.memo(({ content: n, generateImgLink: m, height: y = "auto", theme: x = "light" }) => {
	let S = new h.Renderer(), C = h.lexer(n), w = [
		"code",
		"link",
		"hr",
		"heading",
		"paragraph",
		"codespan",
		"strong",
		"text",
		"image",
		"em",
		"list",
		"list_item",
		"br",
		"html",
		"escape",
		"del",
		"blockquote",
		"checkbox"
	], T = i((e) => /^(https?:\/\/|\/\/)([^\s/$.?#].[^\s]*)$/.test(e), []), E = i((e) => {
		let t = p(e || "");
		return t ? m ? T(t) ? t : m(t) : t : "";
	}, [m]), D = i((n, r) => {
		if (n.type === "script" || n.type === "style") return null;
		if (!w.includes(n.type)) return /* @__PURE__ */ s("span", { dangerouslySetInnerHTML: { __html: b(h.parser([n], { renderer: S })) } });
		let i = null, a = null;
		n.tokens?.length && (a = r?.(n.tokens, r));
		let o = a || t(n.text);
		return n.type === "escape" && (i = o), n.type === "html" && (i = /* @__PURE__ */ s("div", { dangerouslySetInnerHTML: { __html: b(n.text) } })), n.type === "list" && (i = n.order ? /* @__PURE__ */ s("ol", { children: r?.(n.items, r) }) : /* @__PURE__ */ s("ul", { children: r?.(n.items, r) })), n.type === "list_item" && (i = /* @__PURE__ */ s("li", { children: o })), n.type === "del" && (i = /* @__PURE__ */ s("del", { children: o })), n.type === "blockquote" && (i = /* @__PURE__ */ s("blockquote", { children: o })), n.type === "checkbox" && (i = /* @__PURE__ */ s(l, { value: n.checked })), n.type === "br" && (i = /* @__PURE__ */ s("br", {})), n.type === "em" && (i = /* @__PURE__ */ s("em", { children: o })), n.type === "image" && (i = /* @__PURE__ */ s(u, {
			src: E(n.href),
			alt: n.text,
			preview: { mask: /* @__PURE__ */ s(f, {}) }
		})), n.type === "text" && (i = o), n.type === "codespan" && (i = /* @__PURE__ */ s(g, {
			code: !0,
			children: o
		})), n.type === "strong" && (i = /* @__PURE__ */ s(g, {
			strong: !0,
			children: o
		})), n.type === "heading" && (i = /* @__PURE__ */ s(d.Title, {
			level: 4,
			children: o
		})), n.type === "paragraph" && (i = /* @__PURE__ */ c(v, { children: [" ", o] })), n.type === "code" && (i = /* @__PURE__ */ s(e, {
			code: n.text,
			lang: n.lang
		})), n.type === "link" && (i = /* @__PURE__ */ s(_, {
			href: p(n.href || ""),
			title: n.title || "",
			target: "_blank",
			rel: "noopener noreferrer",
			children: o
		})), n.type === "hr" && (i = /* @__PURE__ */ s("hr", { className: "hr" })), i;
	}, [E]), O = (e) => e?.map((e, t) => /* @__PURE__ */ s(r, { children: D(e, O) }, t));
	return a(() => {
		if (!n) return;
		let e = document.querySelectorAll(".markdown-viewer img");
		document.querySelectorAll(".markdown-viewer a").forEach((e) => {
			e.setAttribute("target", "_blank");
		}), e.forEach((e) => {
			let t = e.getAttribute("src");
			e.setAttribute("src", E(t));
		});
	}, [n, E]), /* @__PURE__ */ s(o, { children: /* @__PURE__ */ s("div", {
		style: { height: y },
		className: "markdown-viewer custom-scrollbar-horizontal",
		children: O(C)
	}) });
});
//#endregion
export { x as default };
