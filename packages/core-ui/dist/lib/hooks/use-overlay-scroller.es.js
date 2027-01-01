import e from "./useCoreUIContext.es.js";
import { throttle as t } from "lodash";
import n, { useEffect as r } from "react";
import { useMemoizedFn as i } from "ahooks";
import { useOverlayScrollbars as a } from "overlayscrollbars-react";
//#region src/lib/hooks/use-overlay-scroller.ts
var o = 5e3;
function s(s) {
	let { config: c } = e(), { theme: l } = c, { options: u, events: d, defer: f = !0 } = s || {}, { scrollbars: p, overflow: m, oppositeTheme: h } = u || {}, g = n.useRef(null), _ = n.useRef(null), v = n.useRef(!1), y = n.useRef(null), b = n.useRef(!1), x = n.useRef(null), [S, C] = a({
		options: {
			update: { debounce: 0 },
			overflow: {
				x: "hidden",
				...m
			},
			scrollbars: {
				autoHide: "scroll",
				autoHideDelay: 600,
				clickScroll: "instant",
				...p,
				theme: p?.theme || (l === "light" || !l ? "os-theme-dark" : "os-theme-light")
			}
		},
		events: { ...d },
		defer: f
	});
	_.current = C?.(), g.current = _.current?.elements()?.scrollEventElement;
	let w = () => {
		let e = g.current?.scrollTop, t = g.current?.scrollHeight;
		e + g.current?.clientHeight + 20 >= t ? b.current = !1 : b.current = !0;
	}, T = i(t(() => {
		g.current?.scrollTo?.({
			top: g.current?.scrollHeight,
			behavior: "smooth"
		}), _.current?.update?.();
	}, 100)), E = i(() => {
		g.current?.scrollTo?.({
			top: g.current.scrollHeight,
			behavior: "auto"
		}), _.current?.update?.();
	}), D = i((e) => {
		b.current || (e === 0 ? E() : T());
	}), O = i(() => {
		g.current?.scrollTo?.({
			top: 0,
			behavior: "auto"
		}), _.current?.update?.();
	}), k = () => {
		_.current = C?.(), g.current = _.current?.elements()?.scrollEventElement;
	}, A = i((e) => {
		w(), x.current && clearTimeout(x.current), x.current = setTimeout(() => {
			b.current = !1;
		}, o);
	}), j = () => {
		y.current?.addEventListener?.("wheel", A, { passive: !0 });
	}, M = () => {
		y.current?.removeEventListener?.("wheel", A, { passive: !0 });
	}, N = i((e) => (_.current || e && (S(e), y.current = e, v.current = !0, _.current = C?.(), g.current = _.current?.elements()?.scrollEventElement, j()), _.current));
	return r(() => () => {
		_.current?.destroy?.(), M();
	}, [C]), {
		initialize: N,
		instance: _,
		scrollEventElement: g,
		initialized: v.current,
		getScrollElementScrollableHeight: () => {
			(!_.current || !g.current) && (_.current = C?.(), g.current = _.current?.elements()?.scrollEventElement);
			let e = _.current?.elements().viewport;
			return {
				scrollTop: e?.scrollTop,
				scrollHeight: e?.scrollHeight - e?.clientHeight
			};
		},
		getScrollElement: () => ((!_.current || !g.current) && (_.current = C?.(), g.current = _.current?.elements()?.scrollEventElement), g),
		generateInstance: k,
		destroyInstance: () => {
			_.current?.destroy?.(), M(), _.current = null;
		},
		updateScrollerPosition: D,
		updateScrollerPositionToTop: O,
		scrollToBottom: E,
		scrollToTop: O,
		scrollToTarget: (e, t = 100) => {
			if (!e) return;
			(!_.current || !g.current) && (_.current = C?.(), g.current = _.current?.elements()?.scrollEventElement);
			let n = (_.current?.elements().viewport).getBoundingClientRect(), r = e.getBoundingClientRect(), i = (_.current?.state()).current?.overflowAmount?.y, a = r.top - n.top + i;
			g.current.scroll({
				y: a - t,
				behavior: "smooth"
			}), _.current?.update?.();
		}
	};
}
//#endregion
export { s as default };
