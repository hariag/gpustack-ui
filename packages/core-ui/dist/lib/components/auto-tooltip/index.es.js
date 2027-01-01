import { TooltipOverlayScroller as e } from "../overlay-scroller/index.es.js";
import { throttle as t } from "lodash";
import { useCallback as n, useEffect as r, useMemo as i, useRef as a, useState as o } from "react";
import { jsx as s } from "react/jsx-runtime";
import { Tag as c } from "antd";
import { CloseOutlined as l } from "@ant-design/icons";
import u from "styled-components";
//#region src/lib/components/auto-tooltip/index.tsx
var d = u(c)`
  margin: 0;
  &.tag-filled {
    border: none;
    background-color: var(--ant-color-fill-secondary);
  }
`, f = ({ children: c, maxWidth: u = "100%", minWidth: f, ghost: p = !1, title: m, showTitle: h = !1, tooltipProps: g, radius: _ = 12, filled: v = !1, ...y }) => {
	let b = a(null), [x, S] = o(!1), C = a(null), w = n(() => {
		if (b.current) {
			let { scrollWidth: e, clientWidth: t } = b.current;
			S(e > t);
		}
	}, [b.current]);
	r(() => {
		let e = b.current;
		if (e) return C.current?.disconnect(), C.current = new ResizeObserver(() => {
			w();
		}), C.current?.observe(e), w(), () => {
			C.current?.disconnect(), C.current = null;
		};
	}, [w]), r(() => {
		let e = t(w, 200);
		return window.addEventListener("resize", e), () => {
			window.removeEventListener("resize", e), e.cancel();
		};
	}, [w]), r(() => {
		w();
	}, [c, w]);
	let T = i(() => ({
		maxWidth: u,
		minWidth: f,
		overflow: "hidden",
		textOverflow: "ellipsis",
		whiteSpace: "nowrap",
		...y.style
	}), [u, y.style]);
	return /* @__PURE__ */ s(e, {
		toolTipProps: {
			...g,
			destroyOnHidden: !1
		},
		title: x || h ? m || c : !1,
		children: p ? /* @__PURE__ */ s("div", {
			ref: b,
			style: T,
			"data-overflow": x,
			children: c
		}) : /* @__PURE__ */ s(d, {
			...y,
			variant: "outlined",
			className: `${y.className || ""} ${v ? "tag-filled" : ""}`,
			ref: b,
			style: {
				paddingInline: y.closable ? "8px 22px" : 8,
				borderRadius: _,
				...T
			},
			closeIcon: y.closable ? /* @__PURE__ */ s(l, { style: {
				position: "absolute",
				right: 8,
				top: "50%",
				transform: "translateY(-50%)"
			} }) : !1,
			children: c
		})
	});
};
//#endregion
export { f as default };
