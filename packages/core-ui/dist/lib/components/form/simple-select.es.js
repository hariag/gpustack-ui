import e from "../../hooks/useIntl.es.js";
import t from "../auto-tooltip/index.es.js";
import n from "./base/select.es.js";
import r, { forwardRef as i, useEffect as a, useImperativeHandle as o } from "react";
import { jsx as s, jsxs as c } from "react/jsx-runtime";
import { Checkbox as l, Tag as u } from "antd";
import d from "styled-components";
import "antd/es/checkbox";
//#region src/lib/components/form/simple-select.tsx
var f = d.div`
  display: flex;
  align-items: center;
  gap: 8px;
`, p = d.div`
  .ant-select-item {
    padding-inline-start: 8px;
    &:hover {
      background-color: var(--ant-select-option-active-bg);
    }
  }
  .ant-select-item-option-selected:not(.ant-select-item-option-disabled) {
    background-color: unset;
    font-weight: unset;
    &:hover {
      background-color: var(--ant-select-option-active-bg);
    }
  }
`, m = d.div`
  margin-bottom: 10px;
  padding: 5px 8px;
  font-size: 12px;
  border-bottom: 1px solid var(--ant-color-split);
  .ant-checkbox-wrapper {
    color: var(--ant-color-text-tertiary);
  }
`, h = i((i, d) => {
	let h = e(), { options: g = [], showTags: _, styles: v = {}, optionLabelRender: y, maxTagCount: b, ...x } = i, [S, C] = r.useState({
		checked: !1,
		indeterminate: !1
	}), [w, T] = r.useState(g || []), E = r.useRef(null), D = r.useRef(null);
	Array.isArray(i.value) && i.value.length, a(() => {
		T(g || []);
	}, [g]);
	let O = (e, n) => {
		let { value: r, label: i } = e;
		return /* @__PURE__ */ c(f, { children: [x.mode === "multiple" && (x.value?.includes?.(r) ? /* @__PURE__ */ s(l, { checked: !0 }) : /* @__PURE__ */ s(l, {})), /* @__PURE__ */ s(t, {
			ghost: !0,
			children: y ? y(e) : i
		})] });
	}, k = (e) => {
		let t = e.target.checked, n = w?.map((e) => e.value) || [];
		C({
			checked: t,
			indeterminate: !1
		});
		let r = [...x.value || []];
		r = t ? Array.from(new Set([...r, ...n])) : r.filter((e) => !n.includes(e)), x.onChange?.(r, w || []);
	}, A = (e) => /* @__PURE__ */ c(p, { children: [x.mode === "multiple" && /* @__PURE__ */ s(m, { children: /* @__PURE__ */ s(l, {
		checked: S.checked,
		indeterminate: S.indeterminate,
		onChange: k,
		children: h.formatMessage({ id: "common.checkbox.all" })
	}) }), e] }), j = (e, t) => {
		let n = Array.isArray(e) ? e : [e], r = w?.map((e) => e.value) || [], i = n.length === r?.length;
		C({
			checked: i,
			indeterminate: !i && n.length > 0
		}), x.onChange?.(n, t);
	}, M = (e, t) => !t || !t.label ? !1 : t.label.toLowerCase().includes(e.toLowerCase()), N = (e) => {
		if (!x.value || !Array.isArray(x.value) || e.length === 0) {
			C({
				checked: !1,
				indeterminate: !1
			});
			return;
		}
		let t = new Set(x.value), n = e?.map((e) => e.value) || [], r = n.every((e) => t.has(e));
		C({
			checked: r,
			indeterminate: n.some((e) => t.has(e)) && !r
		});
	}, P = (e) => {
		let { label: t } = e, n = e.isMaxTag ? `+${t.slice(0, -3).slice(1)}` : t;
		return /* @__PURE__ */ s(u, {
			variant: "filled",
			closable: e.closable,
			onClose: e.onClose,
			style: {
				height: 22,
				marginRight: 4,
				borderRadius: 12,
				backgroundColor: "var(--ant-color-fill-secondary)",
				fontSize: "var(--ant-font-size)"
			},
			className: "flex-center",
			children: n
		});
	}, F = (e) => {
		let t = typeof x.showSearch == "object" ? x.showSearch : void 0;
		if (t?.onSearch) t.onSearch(e);
		else {
			let t = g?.filter((t) => t.label.toLowerCase().includes(e.toLowerCase()));
			T(t || []), N(t || []);
		}
	}, I = (e) => {
		x.onBlur?.(e);
	}, L = (e) => {
		x.onFocus?.(e);
	}, R = (e) => {
		e || (N(g), T(g || []));
	};
	return a(() => {
		let e = E.current?.querySelector?.("input");
		if (!e) return;
		let t = (t) => {
			t.key === "Backspace" && e.value === "" && (t.stopPropagation(), t.preventDefault());
		};
		return e.addEventListener("keydown", t), () => {
			e.removeEventListener("keydown", t);
		};
	}, [E.current]), o(d, () => ({
		focus: () => {
			D.current?.focus();
		},
		blur: () => {
			D.current?.blur();
		}
	})), /* @__PURE__ */ s("div", {
		ref: E,
		style: {
			flex: 1,
			...v.wrapper
		},
		children: /* @__PURE__ */ s(n, {
			...x,
			style: {
				width: x.style?.width || "100%",
				...x.style,
				...v.select
			},
			ref: D,
			maxTagTextLength: x.maxTagTextLength ?? 15,
			options: w,
			maxTagCount: b,
			defaultActiveFirstOption: !1,
			popupRender: A,
			optionRender: O,
			tagRender: P,
			menuItemSelectedIcon: !1,
			onChange: j,
			onBlur: I,
			onFocus: L,
			showSearch: {
				onSearch: F,
				filterOption: (typeof x.showSearch == "object" ? x.showSearch.filterOption : void 0) || M
			},
			onOpenChange: R,
			children: i.children
		})
	});
});
//#endregion
export { h as default };
