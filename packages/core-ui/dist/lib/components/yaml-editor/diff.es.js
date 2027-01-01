import e from "../editor-wrap/index2.es.js";
import { Suspense as t, forwardRef as n, lazy as r, useImperativeHandle as i, useRef as a } from "react";
import { jsx as o } from "react/jsx-runtime";
import { LoadingOutlined as s } from "@ant-design/icons";
import { createStyles as c } from "antd-style";
import l from "classnames";
//#region src/lib/components/yaml-editor/diff.tsx
var u = r(() => import("./editor.es.js").then((e) => ({ default: e.DiffEditorInner }))), d = c(({ css: e }) => ({
	container: e`
    border: 1px solid var(--ant-color-border);
    border-radius: var(--ant-border-radius-lg);
    overflow: hidden;
    .monaco-editor .scroll-decoration {
      box-shadow: none;
    }
  `,
	loading: e`
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--ant-color-text-tertiary);
  `
})), f = n(({ original: n, modified: r, height: c = 380, header: f, isDarkTheme: p, readOnly: m, onBlur: h, onChange: g }, _) => {
	let { styles: v } = d(), y = a(null);
	return i(_, () => ({ getValue: () => y.current?.getValue() ?? r }), [r]), /* @__PURE__ */ o("div", {
		className: l(v.container, "yaml-diff-editor-container"),
		children: /* @__PURE__ */ o(t, {
			fallback: /* @__PURE__ */ o(e, {
				header: f,
				children: /* @__PURE__ */ o("div", {
					className: v.loading,
					style: { height: c },
					children: /* @__PURE__ */ o(s, { style: { fontSize: 24 } })
				})
			}),
			children: /* @__PURE__ */ o(u, {
				ref: y,
				original: n,
				modified: r,
				height: c,
				header: f,
				theme: p ? "vs-dark" : "light",
				readOnly: m,
				onBlur: h,
				onChange: g
			})
		})
	});
});
//#endregion
export { f as default };
