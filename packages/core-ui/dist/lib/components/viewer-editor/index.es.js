import e from "../editor-wrap/index2.es.js";
import { forwardRef as t, useEffect as n, useImperativeHandle as r, useRef as i } from "react";
import { jsx as a } from "react/jsx-runtime";
import { LoadingOutlined as o } from "@ant-design/icons";
import s from "@monaco-editor/react";
//#region src/lib/components/viewer-editor/index.tsx
var c = t((t, c) => {
	let { lang: l, value: u, config: d, defaultLang: f, height: p = 380, theme: m = "vs-dark", header: h, variant: g = "borderless", placeholder: _ } = t, v = i(null), y = (e) => {
		e.languages.typescript.javascriptDefaults.setDiagnosticsOptions({
			noSemanticValidation: !1,
			noSyntaxValidation: !1,
			diagnosticCodesToIgnore: [80001]
		});
	}, b = (e, t) => {
		v.current = e;
	}, x = () => {
		v.current && setTimeout(() => {
			v.current?.getAction?.("editor.action.formatDocument")?.run().then(() => {
				console.log("format success");
			});
		}, 100);
	};
	return r(c, () => ({
		format: () => {
			x();
		},
		getValue: () => v.current?.getValue?.(),
		setValue: (e) => {
			v.current?.setValue?.(e);
		},
		editor: v.current
	})), n(() => {
		x(), setTimeout(() => {
			let e = v.current?.getModel().getLineCount();
			v.current?.revealLine(e);
		}, 100);
	}, [u]), /* @__PURE__ */ a(e, {
		header: h,
		variant: g,
		children: /* @__PURE__ */ a(s, {
			height: p,
			theme: m,
			className: "monaco-editor",
			defaultLanguage: f,
			language: l,
			value: u,
			options: {
				minimap: { enabled: !1 },
				scrollbar: {
					verticalScrollbarSize: 6,
					horizontalScrollbarSize: 6
				},
				placeholder: _
			},
			loading: /* @__PURE__ */ a(o, { style: { fontSize: 24 } }),
			beforeMount: y,
			onMount: b
		})
	});
});
//#endregion
export { c as default };
