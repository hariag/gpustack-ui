import e from "../copy-button/index.es.js";
import t from "../editor-wrap/index2.es.js";
import n from "../highlight-code/index.es.js";
import r from "../segment-line/index.es.js";
import i from "react";
import { jsx as a, jsxs as o } from "react/jsx-runtime";
import s from "styled-components";
//#region src/lib/components/command-viewer/index.tsx
var c = s.div`
  width: 100%;
  padding-inline: 12px 10px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background-color: var(--color-editor-header-bg);
`, l = (s) => {
	let { code: l, copyText: u = "", defaultValue: d, options: f = [], headerHeight: p = 40, height: m = 380, showTitle: h = !1, showHeader: g = !1, lang: _, onChange: v } = s || {}, [y, b] = i.useState(d || "");
	return /* @__PURE__ */ a(t, {
		header: /* @__PURE__ */ o(c, { children: [/* @__PURE__ */ a(r, {
			height: p,
			defaultValue: d,
			value: y,
			size: "small",
			options: f,
			showTitle: h,
			onChange: (e) => {
				b(e), v?.(e);
			}
		}), /* @__PURE__ */ a(e, {
			text: u || l,
			size: "small",
			style: { color: "rgba(255,255,255,.7)" }
		})] }),
		children: /* @__PURE__ */ a(n, {
			height: m,
			theme: "dark",
			code: l,
			lang: _ || y,
			copyable: !1,
			showHeader: g
		})
	});
};
//#endregion
export { l as default };
