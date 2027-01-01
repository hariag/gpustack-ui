import { useEffect as e, useRef as t, useState as n } from "react";
import { jsx as r } from "react/jsx-runtime";
//#region src/lib/components/collapse-container/headless-collapse.tsx
function i({ open: i, children: a, minHeight: o = 0, duration: s = 200 }) {
	let c = t(null), [l, u] = n(o);
	return e(() => {
		let e = c.current;
		if (e) if (i) {
			let t = e.scrollHeight;
			u(t);
			let n = setTimeout(() => {
				u("auto");
			}, s);
			return () => clearTimeout(n);
		} else {
			let t = e.scrollHeight;
			u(t), requestAnimationFrame(() => {
				requestAnimationFrame(() => {
					u(0);
				});
			});
		}
	}, [i, s]), /* @__PURE__ */ r("div", {
		ref: c,
		style: {
			height: l,
			overflow: "hidden",
			transition: `height ${s}ms ease`
		},
		children: a
	});
}
//#endregion
export { i as default };
