import e from "../../hooks/useIntl.es.js";
import t from "./list.es.js";
import n, { useEffect as r, useMemo as i, useState as a } from "react";
import { jsx as o, jsxs as s } from "react/jsx-runtime";
import { Checkbox as c, Empty as l, Input as u } from "antd";
import { SearchOutlined as d } from "@ant-design/icons";
import f from "styled-components";
//#region src/lib/components/select-panel/index.tsx
var p = f.div`
  border: 1px solid var(--ant-color-border);
  border-radius: var(--ant-border-radius);
  overflow-y: auto;
  max-height: ${({ $maxHeight: e }) => e ? `${e + 2}px` : "auto"};
`, m = f.div`
  padding: 0;
`, h = f.div`
  padding: 8px 12px 8px;
  display: flex;
  gap: 8px;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--ant-color-split);
  background-color: var(--ant-color-fill-alter);
`, g = ({ height: f = 300, leftWidth: g = 260, options: _, value: v = [], searchPlaceholder: y, notFoundContent: b, onChange: x, styles: S }) => {
	let C = e(), [w, T] = n.useState(!1), [E, D] = n.useState(!1), [O, k] = a(""), A = i(() => _.filter((e) => e.title.toLowerCase().includes(O.toLowerCase())), [_, O]), j = (e) => {
		k(e.target.value);
	}, M = (e) => {
		let t = e.target.checked;
		if (D(t), T(!1), t) {
			let e = _.filter((e) => e.title.toLowerCase().includes(O.toLowerCase())).map((e) => e.key);
			x?.(Array.from(new Set([...v, ...e])));
		} else {
			let e = _.filter((e) => e.title.toLowerCase().includes(O.toLowerCase())).map((e) => e.key), t = v.filter((t) => !e.includes(t));
			x?.(t);
		}
	}, N = (e) => {
		if (_.length === 0) {
			T(!1), D(!1);
			return;
		}
		let t = _.filter((e) => e.title.toLowerCase().includes(O.toLowerCase())).map((e) => e.key), n = e.filter((e) => t.includes(e));
		T(n.length > 0 && n.length < t.length), D(n.length === t.length);
	};
	return r(() => {
		N(v);
	}, [v, _]), /* @__PURE__ */ o(p, {
		$maxHeight: f,
		$leftWidth: g,
		style: S?.container,
		children: /* @__PURE__ */ s(m, { children: [/* @__PURE__ */ s(h, {
			style: S?.header,
			children: [/* @__PURE__ */ s("span", {
				style: {
					display: "flex",
					alignItems: "center",
					gap: 8,
					color: "var(--ant-color-text-tertiary)"
				},
				children: [/* @__PURE__ */ o(c, {
					checked: E,
					indeterminate: w,
					onChange: M
				}), /* @__PURE__ */ o("span", { children: C.formatMessage({ id: "common.select.count" }, { count: v.length }) })]
			}), /* @__PURE__ */ o(u, {
				prefix: /* @__PURE__ */ o(d, { style: { color: "var(--ant-color-text-quaternary)" } }),
				size: "small",
				allowClear: !0,
				status: "null",
				placeholder: y,
				style: {
					width: 300,
					height: 32,
					borderRadius: 4,
					backgroundColor: "var(--ant-color-bg-container) !important"
				},
				onChange: j
			})]
		}), A.length > 0 ? /* @__PURE__ */ o(t, {
			maxHeight: f - 50,
			dataList: A,
			value: v,
			onChange: (e) => {
				x?.(e), N(e);
			}
		}) : /* @__PURE__ */ o(l, {
			image: l.PRESENTED_IMAGE_SIMPLE,
			description: b
		})] })
	});
};
//#endregion
export { g as default };
