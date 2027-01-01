import e from "../../hooks/useIntl.es.js";
import { isNotEmptyValue as t } from "../../utils/index.es.js";
import n from "../auto-tooltip/index.es.js";
import r from "../icon-font/index.es.js";
import i from "./wrapper/index.es.js";
import a from "./wrapper/select.es.js";
import o, { cloneDeep as s } from "lodash";
import { useEffect as c, useMemo as l, useRef as u, useState as d } from "react";
import { jsx as f } from "react/jsx-runtime";
import { Cascader as p, Empty as m, Form as h } from "antd";
import g from "classnames";
//#region src/lib/components/form/cascader.tsx
var _ = (t) => {
	let r = e(), { data: i, optionNode: a, notFoundContent: o } = t;
	if (i.value === "__EMPTY__") return /* @__PURE__ */ f(m, {
		image: !1,
		style: {
			height: 100,
			alignSelf: "center",
			display: "flex",
			justifyContent: "center",
			alignItems: "center"
		},
		description: o || r.formatMessage({ id: "common.search.empty" })
	});
	let s = { maxWidth: 140 };
	return i.parent || (s = void 0), i.parent ? /* @__PURE__ */ f(n, {
		ghost: !0,
		...s,
		children: /* @__PURE__ */ f("span", { children: i.label })
	}) : a ? /* @__PURE__ */ f(a, { data: i }) : /* @__PURE__ */ f(n, {
		ghost: !0,
		children: /* @__PURE__ */ f("span", { children: i.label })
	});
}, v = (m) => {
	let { label: v, placeholder: y, children: b, required: x, description: S, options: C, allowNull: w, isInFormItems: T = !0, alwaysFocus: E = !1, optionNode: D, notFoundContent: O, size: k = "middle", tagRender: A, displayRender: j, ...M } = m, N = e(), [P, F] = d(!1), I = u(null), [L, R] = d(!1), z = "", B = h?.Item?.useStatus?.();
	z = m.status || (T ? B?.status : "") || "";
	let V = l(() => C?.length ? s(C).map((e) => (e.locale && (e.label = N.formatMessage({ id: e.label })), e)) : [], [C, N]);
	c(() => {
		(t(m.value) || w && m.value === null) && F(!0);
	}, [m.value, w]);
	let H = () => {
		!m.disabled && !P && (I.current?.focus?.(), F(!0));
	}, U = (e, n) => {
		t(e) || w && e === null ? F(!0) : F(!1), m.onChange?.(e, n);
	}, W = (e) => {
		F(!0), m.onFocus?.(e);
	}, G = (e) => {
		let t = !m.value || m.value.length === 0;
		w && t ? F(!0) : t && F(!1), m.onBlur?.(e);
	}, K = (e) => {
		R(e), m.onOpenChange?.(e);
	}, q = (e) => {
		if (e.isMaxTag) return e.label?.slice(0, -3);
		let t = o.split(e.value, "__RC_CASCADER_SPLIT__")?.[0];
		return j ? e.label : `${t} / ${e?.label}`;
	}, J = (e) => /* @__PURE__ */ f(n, {
		closable: e.closable,
		onClose: e.onClose,
		maxWidth: 240,
		style: { marginRight: 4 },
		filled: !0,
		children: q(e)
	});
	return /* @__PURE__ */ f(a, { children: /* @__PURE__ */ f(i, {
		className: g("seal-select-wrapper", { "seal-cascader-wrapper-small": k === "small" }),
		classList: L ? "dropdown-visible" : "",
		status: z,
		label: v,
		isFocus: E || P,
		required: x,
		description: S,
		disabled: m.disabled,
		onClick: H,
		children: /* @__PURE__ */ f(p, {
			...M,
			placeholder: y,
			className: k === "small" ? "seal-cascader-small" : "",
			suffixIcon: /* @__PURE__ */ f(r, { type: "icon-down" }),
			optionRender: (e) => /* @__PURE__ */ f(_, {
				data: e,
				notFoundContent: O,
				optionNode: D
			}),
			tagRender: A || J,
			displayRender: j,
			ref: I,
			options: b ? void 0 : V,
			onFocus: W,
			onBlur: G,
			onChange: U,
			notFoundContent: null,
			onOpenChange: K
		})
	}) });
};
//#endregion
export { v as default };
