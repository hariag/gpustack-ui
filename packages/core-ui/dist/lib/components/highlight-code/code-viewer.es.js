import e from "../copy-button/index.es.js";
import { getCommonHighlighter as t, getFullHighlighter as n, loadFullHighlighter as r, warnUnknownLanguage as i } from "./highlighter.es.js";
import { escapeHtml as a } from "./utils.es.js";
import { startTransition as o, useEffect as s, useMemo as c, useState as l } from "react";
import { jsx as u, jsxs as d } from "react/jsx-runtime";
import f from "classnames";
import p from "styled-components";
//#region src/lib/components/highlight-code/code-viewer.tsx
var m = p.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 32px;
  padding: 0 12px;
  font-size: 12px;
  color: var(--ant-color-text-tertiary);
  background-color: #fafafa;
  border-top-left-radius: 4px;
  border-top-right-radius: 4px;
  &.dark {
    background-color: var(--color-editor-header-bg);
    color: rgba(255, 255, 255, 0.65);
  }
`, h = p.div`
  border-radius: var(--border-radius-mini);
  &:hover {
    .custome-scrollbar {
      &::-webkit-scrollbar-thumb {
        background-color: var(--color-scrollbar-thumb);
        border-radius: 4px;
      }
    }
  }
`, g = ({ copyValue: t, lang: n, theme: r, copyable: i }) => /* @__PURE__ */ d(m, {
	className: f({
		dark: r === "dark",
		light: r === "light"
	}),
	children: [/* @__PURE__ */ u("span", { children: n }), i && /* @__PURE__ */ u(e, {
		text: t || "",
		size: "small",
		style: {
			color: "#abb2bf",
			backgroundColor: r === "dark" ? "transparent" : "#fff"
		}
	})]
}), _ = (e) => {
	let { code: p = "", copyValue: m, lang: _, autodetect: v = !0, ignoreIllegals: y = !0, copyable: b = !0, height: x = "auto", style: S, xScrollable: C = !1, showHeader: w = !0 } = e || {}, [T, E] = l(() => !!n()), D = T && n() || t(), O = v && !_, k = !T && (O || !!_ && !D.getLanguage(_));
	s(() => {
		if (!k) return;
		let e = !0;
		return r().then(() => {
			e && o(() => E(!0));
		}).catch(() => {}), () => {
			e = !1;
		};
	}, [k]);
	let A = c(() => {
		let e = !O && !D.getLanguage(_), t = e ? "hljs" : `hljs ${_}`;
		return e ? (T && i(_), {
			value: a(p),
			className: t
		}) : O ? {
			value: D.highlightAuto(p).value,
			className: t
		} : {
			value: D.highlight(p, {
				language: _,
				ignoreIllegals: !0
			}).value,
			className: t
		};
	}, [
		p,
		_,
		O,
		D,
		T
	]);
	return /* @__PURE__ */ d(h, { children: [w && /* @__PURE__ */ u(g, {
		copyValue: m || p || "",
		lang: _,
		copyable: b,
		theme: e.theme || "light"
	}), /* @__PURE__ */ u("pre", {
		className: f("code-pre custome-scrollbar custom-scrollbar-horizontal ", {
			dark: e.theme === "dark",
			light: e.theme === "light",
			"x-scrollable": C
		}),
		style: {
			marginBottom: 0,
			height: x,
			...S
		},
		children: /* @__PURE__ */ u("code", {
			style: {
				minHeight: x,
				...C ? { width: "max-content" } : {}
			},
			className: f(A.className, {
				dark: e.theme === "dark",
				light: e.theme === "light"
			}),
			dangerouslySetInnerHTML: { __html: A.value }
		})
	})] });
};
//#endregion
export { _ as default };
