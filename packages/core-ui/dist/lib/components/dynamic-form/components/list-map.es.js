import e from "../../label-selector/wrapper.es.js";
import t from "./form-widget.es.js";
import n, { createElement as r, useEffect as i, useMemo as a } from "react";
import { Fragment as o, jsx as s, jsxs as c } from "react/jsx-runtime";
import { Button as l } from "antd";
import { MinusOutlined as u } from "@ant-design/icons";
import d from "styled-components";
//#region src/lib/components/dynamic-form/components/list-map.tsx
var f = d.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
`, p = d.div`
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
`, m = ({ schemaList: e, data: n, onChange: i, validateStatus: a, disabled: c }) => {
	let l = (e, t) => {
		if (t?.target?.type === "checkbox") {
			let n = t.target?.checked;
			i?.({ [e]: n });
		} else {
			let n = t?.target ? t.target.value : t;
			i?.({ [e]: n });
		}
	};
	return /* @__PURE__ */ s(o, { children: e.map((e) => /* @__PURE__ */ r(t, {
		status: a?.[e.name],
		widget: e.type,
		...e,
		disabled: c || e.readOnly,
		key: e.name,
		value: n?.[e.name],
		checked: n?.[e.name],
		isInFormItems: !1,
		onChange: (t) => l(e.name, t)
	})) });
}, h = ({ dataList: t = [], label: r, btnText: o, properties: d = {}, requiredFields: h = [], minItems: g = 0, validateStatusList: _ = [], disabled: v, onAdd: y, onDelete: b, onChange: x }) => {
	let [S, C] = n.useState(t || []), w = a(() => Object.entries(d).map(([e, t]) => ({
		...t,
		required: h.includes(e),
		name: e
	})), [d, h]), T = () => {
		let e = Object.keys(d), t = [...S, { ...e.reduce((e, t) => ({
			...e,
			[t]: ""
		}), {}) }];
		C(t), y?.(t);
	}, E = (e) => {
		let t = S[e], n = S.filter((t, n) => n !== e);
		C(n), b?.(t, n);
	}, D = (e, t) => {
		let n = [...S];
		n[e] = {
			...n[e],
			...t
		}, C(n), x?.(n);
	};
	return i(() => {
		!t.length && g > 0 && T();
	}, []), i(() => {
		C(t);
	}, [t]), /* @__PURE__ */ s(e, {
		label: r,
		btnText: o,
		onAdd: T,
		disabled: v,
		children: S.map((e, t) => /* @__PURE__ */ c(f, { children: [/* @__PURE__ */ s(p, { children: /* @__PURE__ */ s(m, {
			schemaList: w,
			data: e,
			validateStatus: _?.[t],
			disabled: v,
			onChange: (e) => D(t, e)
		}) }), !v && /* @__PURE__ */ s(l, {
			size: "small",
			type: "default",
			shape: "circle",
			style: {
				width: 24,
				marginLeft: 10,
				flex: "none"
			},
			icon: /* @__PURE__ */ s(u, {}),
			onClick: () => E(t)
		})] }, t))
	});
};
//#endregion
export { h as default };
