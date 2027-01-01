import e from "../../hooks/use-body-scroll.es.js";
import t from "../../hooks/use-overlay-scroller.es.js";
import { ScrollerContext as n } from "./use-scroller-context.es.js";
import r from "react";
import { jsx as i } from "react/jsx-runtime";
import { Modal as a } from "antd";
import o from "styled-components";
//#region src/lib/components/scroller-modal/index.tsx
var s = o.div`
  display: flex;
  align-items: center;
  max-width: 360px;
  text-overflow: ellipsis;
  overflow: hidden;
  white-space: nowrap;
`, c = (o) => {
	let c = r.useRef(null), { saveScrollHeight: l, restoreScrollHeight: u } = e(), { initialize: d, destroyInstance: f, scrollToBottom: p } = t();
	return r.useEffect(() => {
		if (o.open) return l(), () => {
			u();
		};
	}, [
		o.open,
		l,
		u
	]), r.useEffect(() => {
		let e = null;
		return o.open && (e = setTimeout(() => {
			c.current && d(c.current);
		}, 100)), () => {
			e && clearTimeout(e), f();
		};
	}, [o.open, d]), /* @__PURE__ */ i(a, {
		title: /* @__PURE__ */ i(s, { children: o.title }),
		destroyOnHidden: !0,
		styles: {
			container: { padding: 0 },
			header: {
				padding: "var(--ant-modal-content-padding)",
				paddingBottom: "0",
				marginBottom: 16
			},
			body: {
				padding: "0",
				paddingBlockEnd: o.footer ? "0" : "24px"
			},
			footer: o.footer ? {
				padding: "12px 24px 24px",
				margin: "0"
			} : {}
		},
		...o,
		children: /* @__PURE__ */ i(n.Provider, {
			value: { scrollToBottom: p },
			children: /* @__PURE__ */ i("div", {
				ref: c,
				"data-overlayscrollbars-initialize": !0,
				className: "overlay-scroller-wrapper",
				hidden: !1,
				style: {
					paddingInline: 24,
					paddingBlockEnd: 0,
					maxHeight: o.maxContentHeight || 500,
					overflowY: "auto",
					width: "100%"
				},
				children: o.children
			})
		})
	});
};
//#endregion
export { c as default };
