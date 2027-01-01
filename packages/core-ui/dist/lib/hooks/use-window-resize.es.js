import { breakpoints as e } from "../config/index.es.js";
import t from "lodash";
import { useEffect as n, useMemo as r, useState as i } from "react";
//#region src/lib/hooks/use-window-resize.ts
function a() {
	let [a, o] = i({
		width: window.innerWidth,
		height: window.innerHeight
	}), s = r(() => {
		let t = a.width;
		return t < e.sm ? {
			isMobile: !0,
			isTablet: !1,
			isDesktop: !1,
			currentPoint: "sm"
		} : t < e.md ? {
			isMobile: !1,
			isTablet: !0,
			isDesktop: !1,
			currentPoint: "md"
		} : t < e.lg ? {
			isMobile: !1,
			isTablet: !1,
			isDesktop: !0,
			currentPoint: "lg"
		} : {
			isMobile: !1,
			isTablet: !1,
			isDesktop: !0,
			currentPoint: "xl"
		};
	}, [a.width]), c = r(() => t.throttle(() => {
		o({
			width: window.innerWidth,
			height: window.innerHeight
		});
	}, 200), []);
	return n(() => (window.addEventListener("resize", c), () => {
		c.cancel(), window.removeEventListener("resize", c);
	}), [c]), {
		...s,
		size: a
	};
}
//#endregion
export { a as default };
