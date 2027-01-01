import { useColumnWrapperContext as e } from "../column-wrapper/use-column-wrapper-context.es.js";
import t from "../segment-line/index.es.js";
import n from "./use-field-scroll.es.js";
import r from "./use-scroll-spy.es.js";
import i from "lodash";
import a, { forwardRef as o, useEffect as s, useImperativeHandle as c, useRef as l } from "react";
import { jsx as u, jsxs as d } from "react/jsx-runtime";
import { useMemoizedFn as f } from "ahooks";
import p from "styled-components";
//#region src/lib/components/scroll-spy-tabs/index.tsx
var m = p.div`
  position: sticky;
  top: ${(e) => e.$top || 0}px;
  z-index: 10;
  margin-bottom: 16px;
  border-bottom: 1px solid var(--ant-color-split);
  background-color: var(--ant-color-bg-elevated);
`, h = o(({ getScrollElementScrollableHeight: o, segmentedTop: p, segmentOptions: h, defaultTarget: g, value: _, onChange: v, onScrollChange: y, scrollSpy: b = !0, scrollOffset: x, activeKey: S, setActiveKey: C, children: w }, T) => {
	let [E, D] = a.useState(g || h[0]?.value || ""), O = _ ?? E, k = l(), A = l(void 0), j = l(_), M = l(null), { viewportElement: N } = e(), P = l(null), F = l(null), { scrollToSegment: I, holderHeight: L, containerRef: R, holderRef: z } = n({
		activeKey: S,
		setActiveKey: C,
		segmentOptions: h,
		segmentedTop: p,
		headerRef: M,
		scrollOffset: x,
		getScrollElementScrollableHeight: o,
		onScrollCommit: (e) => P.current?.(e),
		onScrollAbort: (e) => F.current?.(e)
	}), { lockForNavigation: B, notifyScrollCommit: V, notifyScrollAbort: H, pinTarget: U, releaseLock: W } = r({
		enabled: b,
		containerRef: R,
		headerRef: M,
		viewportElement: N,
		segmentOptions: h,
		segmentedTop: p,
		activeTarget: O,
		onSyncTarget: f((e) => {
			if (e !== O) {
				if (k.current = void 0, A.current = e, _ === void 0) {
					D(e), y?.(e);
					return;
				}
				y ? y(e) : v?.(e);
			}
		})
	});
	P.current = V, F.current = H;
	let G = f((e) => {
		_ === void 0 && D(e), I(e, { offsetTop: p.offsetTop });
	}), [K] = a.useState(() => i.throttle(G, 500, { trailing: !0 }));
	s(() => {
		let e = k.current;
		e !== void 0 && (_ !== void 0 && _ !== e || !h.some((t) => t.value === e)) && (K.cancel(), k.current = void 0, W()), _ !== void 0 && _ !== j.current && (_ === A.current ? A.current = void 0 : _ !== k.current && U(_)), j.current = _;
	}, [
		_,
		h,
		K,
		W,
		U
	]), s(() => () => K.cancel(), [K]);
	let q = (e) => {
		k.current = e, A.current = void 0, B(e), v?.(e), K(e);
	};
	return c(T, () => ({ handleTargetChange: q })), /* @__PURE__ */ d("div", {
		ref: R,
		children: [
			h.length > 0 && /* @__PURE__ */ u(m, {
				ref: M,
				$top: p.top,
				children: /* @__PURE__ */ u(t, {
					theme: "light",
					value: O,
					onChange: (e) => q(String(e)),
					options: h
				})
			}),
			w,
			/* @__PURE__ */ u("div", {
				ref: z,
				className: "holder",
				style: { height: L }
			})
		]
	});
});
//#endregion
export { h as default };
