import e from "../../icon-font/index.es.js";
import t from "../components/not-found-content.es.js";
import n from "./styles.module.es.js";
import r, { forwardRef as i, useImperativeHandle as a } from "react";
import { Fragment as o, jsx as s, jsxs as c } from "react/jsx-runtime";
import { Select as l } from "antd";
//#region src/lib/components/form/base/select.tsx
var u = i((i, u) => {
	let { notFoundContent: d, loading: f, ...p } = i, [m, h] = r.useState(!1), g = r.useRef(null);
	a(u, () => ({ ...g.current || {} }));
	let _ = (e) => {
		h(!0), i.onFocus?.(e);
	}, v = (e) => {
		h(!1), i.onBlur?.(e);
	}, y = () => i.suffixIcon ? i.suffixIcon : i.showSearch && m ? void 0 : /* @__PURE__ */ s(e, { type: "icon-down" });
	return /* @__PURE__ */ s(l, {
		...p,
		notFoundContent: /* @__PURE__ */ s(t, {
			loading: f,
			notFoundContent: d
		}),
		placeholder: i.placeholder,
		ref: g,
		onFocus: _,
		onBlur: v,
		suffixIcon: y(),
		popupRender: i.footer ? (e) => /* @__PURE__ */ c(o, { children: [e, i.footer && /* @__PURE__ */ s("div", {
			className: n.footer,
			children: i.footer
		})] }) : void 0
	});
});
//#endregion
export { u as default };
