import e from "../editor-wrap/index2.es.js";
import { forwardRef as t, useEffect as n, useId as r, useImperativeHandle as i, useRef as a } from "react";
import { jsx as o } from "react/jsx-runtime";
import { LoadingOutlined as s } from "@ant-design/icons";
import c, { DiffEditor as l, loader as u } from "@monaco-editor/react";
import * as d from "monaco-editor";
import { yamlDefaults as f } from "monaco-yaml";
//#region src/lib/components/yaml-editor/editor.tsx
u.config({ monaco: d });
var p = "inmemory://model/config.yaml", m = 512 * 1024, h = /* @__PURE__ */ new Map(), g = (e, t) => {
	let n = d.Uri.parse(e).toString();
	if (t) {
		if (h.get(n) === t) return;
		h.set(n, t);
	} else if (!h.delete(n)) return;
	f.setDiagnosticsOptions({
		validate: !1,
		enableSchemaRequest: !0,
		hover: !1,
		schemas: Array.from(h, ([e, t]) => ({
			uri: `${e}.schema.json`,
			fileMatch: [e],
			schema: t
		}))
	});
}, _ = (e, t) => {
	t && h.get(d.Uri.parse(e).toString()) === t && g(e, void 0);
}, v = /* @__PURE__ */ new Map(), y = /* @__PURE__ */ new Set(), b = (e, t) => {
	let n = d.Uri.parse(e).toString(), r = d.languages.json.jsonDefaults;
	if (t) {
		if (v.get(n) === t) return;
		v.set(n, t);
	} else if (!v.delete(n) && r.diagnosticsOptions.validate === !0 && r.diagnosticsOptions.allowComments === !1) return;
	let i = Array.from(v, ([e, t]) => ({
		uri: `${e}.schema.json`,
		fileMatch: [e],
		schema: t
	})), a = (r.diagnosticsOptions.schemas ?? []).filter(({ uri: e }) => !y.has(e));
	y = new Set(i.map(({ uri: e }) => e)), r.setDiagnosticsOptions({
		...r.diagnosticsOptions,
		validate: !0,
		allowComments: !1,
		schemas: [...a, ...i]
	});
};
function x({ value: e, height: t, path: i, schema: a, isDarkTheme: l, options: u, onChange: f }) {
	let p = r(), m = i ?? `inmemory://model/json-${p}.json`;
	return n(() => (b(m, a), () => {
		let e = d.Uri.parse(m).toString();
		a && v.get(e) === a && b(m, void 0);
	}), [m, a]), /* @__PURE__ */ o(c, {
		language: "json",
		path: m,
		height: t,
		theme: l ? "vs-dark" : "vs",
		value: e,
		onChange: f,
		loading: /* @__PURE__ */ o(s, { style: { fontSize: 24 } }),
		options: {
			minimap: { enabled: !1 },
			fontSize: 14,
			scrollBeyondLastLine: !1,
			automaticLayout: !0,
			scrollbar: {
				verticalScrollbarSize: 6,
				horizontalScrollbarSize: 6
			},
			...u
		}
	});
}
var S = t((t, r) => {
	let { value: l, height: u = 380, theme: d = "vs-dark", header: f, variant: h = "borderless", schema: v, path: y = p, placeholder: b, onChange: x, onBlur: S, onFocus: C } = t, w = a(null), T = a(null), E = a(null), D = (e, t) => {
		w.current = e, T.current = t, e.onDidBlurEditorText?.(() => {
			S?.();
		}), e.onDidFocusEditorText?.(() => {
			C?.();
		});
	}, O = () => {
		w.current && setTimeout(() => {
			(w.current?.getModel?.()?.getValueLength?.() ?? 0) > m || w.current?.getAction?.("editor.action.formatDocument")?.run();
		}, 100);
	}, k = () => {
		let e = w.current?.getModel()?.uri;
		return T.current?.editor.getModelMarkers({ resource: e });
	};
	return i(r, () => ({
		format: () => {
			O();
		},
		getValue: () => w.current?.getValue?.(),
		setValue: (e) => {
			w.current?.setValue?.(e);
		},
		dispose: () => {
			w.current?.dispose?.(), E.current?.dispose?.();
		},
		validate() {
			return k();
		},
		editor: w.current
	})), n(() => {
		O();
	}, [l]), n(() => (g(y, v), () => _(y, v)), [y, v]), /* @__PURE__ */ o(e, {
		header: f,
		variant: h,
		children: /* @__PURE__ */ o(c, {
			path: y,
			defaultPath: y,
			height: u,
			theme: d,
			className: "monaco-editor",
			defaultLanguage: "yaml",
			language: "yaml",
			value: l,
			options: {
				minimap: { enabled: !1 },
				quickSuggestions: !0,
				suggestOnTriggerCharacters: !0,
				fontSize: 14,
				scrollbar: {
					verticalScrollbarSize: 6,
					horizontalScrollbarSize: 6
				}
			},
			loading: /* @__PURE__ */ o(s, { style: { fontSize: 24 } }),
			onMount: D,
			onChange: x
		})
	});
}), C = {
	ignoreTrimWhitespace: !1,
	readOnly: !1,
	scrollBeyondLastLine: !1,
	scrollbar: {
		alwaysConsumeMouseWheel: !1,
		verticalScrollbarSize: 6,
		horizontalScrollbarSize: 6
	},
	wordWrap: "on",
	fontSize: 14
}, w = {
	...C,
	readOnly: !0
}, T = t(({ original: t, modified: r, height: c = 380, theme: u = "vs-dark", header: d, readOnly: f = !1, onBlur: p, onChange: m }, h) => {
	let g = a(null), _ = a(p), v = a(m);
	return n(() => {
		_.current = p, v.current = m;
	}, [p, m]), i(h, () => ({ getValue: () => g.current?.getValue?.() ?? r }), [r]), /* @__PURE__ */ o(e, {
		header: d,
		children: /* @__PURE__ */ o(l, {
			height: c,
			theme: u,
			className: "monaco-editor",
			language: "yaml",
			original: t,
			modified: r,
			options: f ? w : C,
			loading: /* @__PURE__ */ o(s, { style: { fontSize: 24 } }),
			onMount: (e) => {
				let t = e.getModifiedEditor();
				g.current = t, t.onDidChangeModelContent?.((e) => {
					e.isFlush || v.current?.(t.getValue());
				}), t.onDidBlurEditorText?.(() => {
					t.getModel() && _.current?.(t.getValue());
				});
			}
		})
	});
});
//#endregion
export { T as DiffEditorInner, x as JsonEditorInner, S as default };
