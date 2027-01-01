import e from "../../hooks/useIntl.es.js";
import { MAX_YAML_FILE_SIZE as t, checkYamlFile as n } from "./yaml-file.es.js";
import { Suspense as r, forwardRef as i, lazy as a, useCallback as o, useImperativeHandle as s, useRef as c } from "react";
import { jsx as l, jsxs as u } from "react/jsx-runtime";
import { Button as d, Typography as f, Upload as p, message as m } from "antd";
import { ImportOutlined as h, LoadingOutlined as g } from "@ant-design/icons";
import _ from "styled-components";
import "antd/lib/upload";
//#region src/lib/components/yaml-editor/index.tsx
var v = a(() => import("./editor.es.js")), { Text: y } = f, b = _.div`
  position: relative;
  border: 1px solid var(--ant-color-border);
  border-radius: var(--ant-border-radius-lg);
  .monaco-editor .scroll-decoration {
    box-shadow: none;
  }
  .monaco-editor {
    border-radius: 0 0 var(--ant-border-radius-lg) var(--ant-border-radius-lg);
    overflow: hidden;
  }
`, x = _(y)`
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 4px 6px;
  background-color: var(--ant-color-bg-elevated);
  border-radius: 0 0 var(--ant-border-radius-lg) var(--ant-border-radius-lg);
`, S = _.div`
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--ant-color-text-tertiary);
`, C = _.div`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 40px;
  padding-inline: 10px;
  font-size: 14px;
  border-bottom: 1px solid var(--ant-color-border);
  background-color: var(--ant-color-fill-quaternary);
  border-radius: var(--ant-border-radius-lg) var(--ant-border-radius-lg) 0 0;
`, w = i((i, a) => {
	let { value: f, height: _ = 380, variant: y = "borderless", isDarkTheme: w, schema: T, path: E, placeholder: D, validateMessage: O, title: k, maxSize: A = t, onUpload: j, onChange: M, onBlur: N, onFocus: P } = i, F = e(), I = c(null), L = c(null), R = (e) => {
		I.current?.setValue ? I.current.setValue(e) : L.current = e;
	}, z = typeof f == "string" ? f : "";
	f != null && typeof f != "string" && console.error("[YamlEditor] `value` must be a YAML string, received", typeof f, "— serialize it before passing it in.");
	let B = o((e) => {
		I.current = e, e && L.current !== null && (e.setValue?.(L.current), L.current = null);
	}, []);
	return s(a, () => ({
		format: () => {
			I.current?.format();
		},
		getValue: () => I.current?.getValue?.(),
		setValue: (e) => {
			R(e);
		},
		dispose: () => {
			I.current?.dispose?.();
		},
		validate() {
			return I.current?.validate();
		},
		editor: I.current
	})), /* @__PURE__ */ u(b, {
		className: "yaml-editor-container",
		style: { minHeight: _ },
		children: [/* @__PURE__ */ l(r, {
			fallback: /* @__PURE__ */ l(S, {
				style: { height: _ },
				children: /* @__PURE__ */ l(g, { style: { fontSize: 24 } })
			}),
			children: /* @__PURE__ */ l(v, {
				ref: B,
				header: /* @__PURE__ */ u(C, { children: [/* @__PURE__ */ l("span", {
					className: "title",
					children: k || "YAML"
				}), /* @__PURE__ */ l(p, {
					name: "file",
					multiple: !1,
					beforeUpload: (e) => {
						let t = n(e, A);
						if (t) return m.error(F.formatMessage({ id: t.id }, t.values)), !1;
						let r = new FileReader();
						return r.onload = (e) => {
							let t = e.target?.result;
							typeof t == "string" ? (j?.(t), R(t)) : m.error("Failed to read file content!");
						}, r.readAsText(e), !1;
					},
					showUploadList: !1,
					accept: ".yaml,.yml,text/yaml,application/x-yaml",
					children: /* @__PURE__ */ l(d, {
						icon: /* @__PURE__ */ l(h, {}),
						type: "text",
						size: "small",
						children: F.formatMessage({ id: "common.button.import" })
					})
				})] }),
				variant: y,
				height: _,
				theme: w ? "vs-dark" : "light",
				value: z,
				placeholder: D,
				schema: T,
				path: E,
				onChange: M,
				onBlur: N,
				onFocus: P
			})
		}), O && /* @__PURE__ */ l(x, {
			type: "danger",
			children: O
		})]
	});
});
//#endregion
export { w as default };
