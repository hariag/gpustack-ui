import { throttle as e } from "lodash";
import { useEffect as t, useRef as n } from "react";
import { useMemoizedFn as r } from "ahooks";
import { useInView as i } from "react-intersection-observer";
//#region src/lib/components/infinite-scroller/use-infinite-scroll.ts
function a({ total: a, current: o, loading: s, refresh: c, onBottom: l, throttleDelay: u = 300 }) {
	let { ref: d, inView: f } = i({ threshold: .2 }), p = n(!0), m = r(e(() => {
		s || o >= a || (l?.(), c(o + 1));
	}, u));
	return t(() => {
		if (f) {
			if (p.current) {
				p.current = !1;
				return;
			}
			m();
		}
	}, [f, m]), {
		observerRef: d,
		throttledLoadMore: m
	};
}
//#endregion
export { a as useInfiniteScroll };
