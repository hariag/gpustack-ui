import { parseParamsString as e } from "../../utils/index.es.js";
import t from "../label-selector/wrapper.es.js";
import n from "./list-item.es.js";
import r from "lodash";
import i, { useEffect as a } from "react";
import { Fragment as o, jsx as s } from "react/jsx-runtime";
//#region src/lib/components/list-input/index.tsx
var c = (c) => {
	let { value: l, label: u, description: d, onChange: f, onBlur: p, onDelete: m, btnText: h, options: g, labelExtra: _, trim: v = !0, styles: y, required: b, disabled: x, renderItem: S } = c, [C, w] = i.useState([]), T = i.useRef(0), E = () => {
		T.current += 1;
	}, D = (e) => {
		let t = r.cloneDeep(C);
		t.splice(e, 1);
		let n = r.map(t, "value").filter((e) => !!e);
		w(t), f?.(n), m?.(e);
	}, O = (e, t) => {
		let n = r.cloneDeep(C);
		n[t].value = e;
		let i = r.map(n, "value").filter((e) => !!e);
		w(n), f?.(i);
	}, k = () => {
		E();
		let e = r.cloneDeep(C);
		e.push({
			value: "",
			uid: T.current
		}), w(e);
	}, A = (t, n) => {
		let i = t.clipboardData?.getData("text");
		if (!i) return;
		let a = e(i);
		if (a.length <= 1) return;
		t.preventDefault();
		let o = r.cloneDeep(C), s = v ? a[0]?.trim() : a[0];
		o[n].value = s || "";
		for (let e = 1; e < a.length; e++) {
			E();
			let t = v ? a[e]?.trim() : a[e];
			o.splice(n + e, 0, {
				value: t || "",
				uid: T.current
			});
		}
		let c = r.map(o, "value").filter((e) => !!e);
		w(o), f?.(c);
	};
	return i.useEffect(() => {
		let e = l ?? [], t = r.map(C, "value").filter((e) => !!e);
		r.isEqual(t, e) || w(r.map(e, (e) => (E(), {
			value: e,
			uid: T.current
		})));
	}, [l]), a(() => {
		b && C.length === 0 && k();
	}, [b]), /* @__PURE__ */ s(t, {
		styles: y,
		label: u,
		required: b,
		description: d,
		labelExtra: _,
		onAdd: k,
		btnText: h,
		disabled: x,
		children: /* @__PURE__ */ s(o, { children: r.map(C, (e, t) => /* @__PURE__ */ s(n, {
			required: b && C.length === 1,
			placeholder: c.placeholder,
			options: g,
			data: e,
			value: e.value,
			onBlur: (e) => p?.(e, t),
			onRemove: () => D(t),
			onChange: (e) => O(e, t),
			onPaste: (e) => A(e, t),
			trim: v,
			disabled: x,
			renderItem: S
		}, e.uid)) })
	});
};
//#endregion
export { c as default };
