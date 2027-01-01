import e from "../../hooks/use-overlay-scroller.es.js";
import { WrapperContext as t } from "./use-column-wrapper-context.es.js";
import n, { useCallback as r } from "react";
import { jsx as i, jsxs as a } from "react/jsx-runtime";
import o from "styled-components";
//#region src/lib/components/column-wrapper/index.tsx
var s = o.div`
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  position: relative;
  width: 100%;
`, c = o.div`
  flex: 1;
  min-height: 0;
  position: relative;
  overflow-y: auto;
`, l = o.div`
  padding-block: 0;
  background-color: var(--ant-color-bg-elevated);
`, u = ({ children: o, footer: u, maxHeight: d, styles: f = {} }) => {
	let p = n.useRef(null), m = n.useRef(null), h = n.useRef(null), [g, _] = n.useState(null), [v] = n.useState(() => ({
		initialized: (e) => {
			_(e?.elements?.()?.viewport ?? null);
		},
		destroyed: () => {
			_(null);
		}
	})), { initialize: y, instance: b, scrollEventElement: x, scrollToBottom: S, scrollToTarget: C, getScrollElementScrollableHeight: w } = e({
		options: { scrollbars: { autoHide: "move" } },
		events: v
	});
	n.useEffect(() => {
		p.current && y(p.current);
	}, []);
	let T = r((e) => {
		h.current.style.paddingBottom = `${e}px`;
	}, []);
	return /* @__PURE__ */ i(t.Provider, {
		value: {
			scroller: p,
			osInstance: b,
			scrollEventElement: x,
			getScrollElementScrollableHeight: w,
			scrollToBottom: S,
			scrollToTarget: C,
			setSScrollContentPaddingBottom: T,
			viewportElement: g
		},
		children: /* @__PURE__ */ a(s, {
			style: {
				height: d || "100%",
				...f.wrapper
			},
			children: [/* @__PURE__ */ i(c, {
				ref: p,
				style: {
					padding: "16px 24px",
					...f.container
				},
				children: /* @__PURE__ */ i("div", {
					ref: h,
					children: o
				})
			}), u && /* @__PURE__ */ i(l, {
				ref: m,
				children: u
			})]
		})
	});
};
//#endregion
export { u as default };
