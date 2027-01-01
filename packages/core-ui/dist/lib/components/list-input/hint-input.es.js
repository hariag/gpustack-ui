import e from "../form/auto-complete.es.js";
import t from "lodash";
import n from "react";
import { jsx as r } from "react/jsx-runtime";
//#region src/lib/components/list-input/hint-input.tsx
var i = /[^=]+=[^=]*$/, a = (a) => {
	let { value: o, label: s, onChange: c, onBlur: l, onPaste: u, disabled: d, sourceOptions: f, trim: p = !0 } = a, m = n.useRef(0), h = n.useRef(""), [g, _] = n.useState([]), v = (e) => {
		if (!e) {
			_(f || []);
			return;
		}
		let n = e.match(i);
		if (!n) {
			_(t.filter(f, (t) => t.label.includes(e)));
			return;
		}
		let [r, a] = t.split(n[0], "="), o = t.find(f, (e) => e.label === r);
		if (!o) {
			_([]);
			return;
		}
		_(t.filter(o.opts, (e) => e.label.includes(String(a))));
	}, y = (e) => {
		let n = h.current.match(i);
		c(n ? `${t.split(n[0], "=")[0]}=${e}` : e?.trim());
	}, b = t.debounce((e) => {
		m.current = e.target.selectionStart, h.current = e.target.value.slice(0, m.current), v(h.current);
	}, 100);
	return /* @__PURE__ */ r(e, {
		placeholder: a.placeholder,
		defaultActiveFirstOption: !0,
		value: o,
		onInput: (e) => {
			b(e), c(e.target.value);
		},
		onSelect: (e) => {
			y(e), _([]);
		},
		onFocus: b,
		onBlur: l,
		label: s,
		options: g,
		trim: p,
		disabled: d,
		style: {
			flex: 1,
			minWidth: 0
		},
		onPaste: u
	});
};
//#endregion
export { a as default };
