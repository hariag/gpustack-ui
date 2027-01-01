import e from "../../hooks/useIntl.es.js";
import t from "./inner.es.js";
import n from "lodash";
import { useEffect as r, useState as i } from "react";
import { jsx as a } from "react/jsx-runtime";
//#region src/lib/components/label-selector/index.tsx
var o = ({ value: o, onChange: s, onBlur: c, onDelete: l, disabled: u, label: d, btnText: f, description: p, isAutoComplete: m, enablePaste: h = !0 }) => {
	let g = e(), [_, v] = i({}), [y, b] = i([]);
	r(() => {
		let e = o ?? {};
		n.isEqual(e, _) || (v(e), b(n.map(n.keys(e), (t) => ({
			key: t,
			value: e[t]
		}))));
	}, [o]);
	let x = (e) => {
		b(e);
	}, S = (e) => {
		v(e), s?.(e);
	}, C = (e) => {
		let t = n.reduce(e, (e, t) => (t.key && (e[t.key] = t.value), e), {});
		s?.(t);
	};
	return /* @__PURE__ */ a(t, {
		disabled: u,
		label: d,
		btnText: f,
		description: p ?? g.formatMessage({ id: "models.form.keyvalue.paste" }),
		isAutoComplete: m,
		labels: _,
		labelList: y,
		onChange: S,
		onLabelListChange: x,
		onPaste: (e, t) => {
			if (!h) return;
			let r = e.clipboardData.getData("text");
			if (!r || r.indexOf("=") === -1) return;
			e.preventDefault();
			let i = n.split(r, /\r?\n/).map((e) => e.trim()).filter((e) => e && e.includes("=")).map((e) => {
				let [t = "", n = ""] = e.split(/=(.+)/);
				return {
					key: t.trim(),
					value: n.trim()
				};
			}), a = [...y];
			a.splice(t, 1, ...i), C(a), b(a);
		},
		onBlur: c,
		onDelete: l
	});
};
//#endregion
export { o as default };
