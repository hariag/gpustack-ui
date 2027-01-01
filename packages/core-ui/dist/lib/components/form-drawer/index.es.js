import e from "../column-wrapper/index.es.js";
import t from "../modal-footer/index.es.js";
import n from "../scroller-modal/gs-drawer.es.js";
import "react";
import { Fragment as r, jsx as i, jsxs as a } from "react/jsx-runtime";
import { Tag as o } from "antd";
//#region src/lib/components/form-drawer/index.tsx
var s = {
	padding: "16px 24px 8px",
	display: "flex",
	justifyContent: "flex-end"
}, c = ({ title: c, open: l, onCancel: u, onSubmit: d, children: f, width: p = 600, subTitle: m, footer: h, loading: g, dismissible: _ = !1 }) => /* @__PURE__ */ i(n, {
	title: /* @__PURE__ */ a(r, { children: [c, m && /* @__PURE__ */ i(o, {
		variant: "outlined",
		style: {
			fontSize: 12,
			fontWeight: 400,
			marginLeft: 8,
			borderRadius: 4,
			borderColor: "var(--ant-color-border-secondary)",
			color: "var(--ant-color-text-secondary)"
		},
		children: m
	})] }),
	open: l,
	onClose: u,
	destroyOnHidden: !0,
	mask: { closable: _ },
	keyboard: _,
	styles: { wrapper: { width: p } },
	footer: !1,
	children: /* @__PURE__ */ i(e, {
		styles: { container: { paddingBlock: 0 } },
		footer: h ?? /* @__PURE__ */ i(t, {
			onOk: d,
			onCancel: u,
			loading: g,
			style: s
		}),
		children: f
	})
});
//#endregion
export { c as default };
