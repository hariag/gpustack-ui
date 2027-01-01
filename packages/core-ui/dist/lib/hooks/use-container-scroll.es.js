import e from "lodash";
import { useEffect as t, useMemo as n, useRef as r } from "react";
//#region src/lib/hooks/use-container-scroll.ts
function i(i, a) {
	let o = r(!1), s = r(i), c = r(a), l = r(a?.toBottom);
	r(null);
	let u = n(() => e.debounce(() => {
		o.current = !1;
	}, 5e3), []), d = (e) => {
		o.current = !0, u.cancel?.(), u();
	}, f = () => {
		let { scrollHeight: e, clientHeight: t, scrollTop: n } = s.current?.current || {};
		c.current?.toBottom && l.current && e > t + n ? (s.current.current.scrollTop = e, o.current = !1) : !o.current && e > t + n && s.current?.current && (s.current.current.scrollTop += 10, window.requestAnimationFrame(f));
	};
	return t(() => () => {
		u.cancel();
	}, [u]), {
		handleContentWheel: d,
		updateScrollerPosition: () => {
			o.current || window.requestAnimationFrame(f);
		},
		scroller: s
	};
}
//#endregion
export { i as default };
