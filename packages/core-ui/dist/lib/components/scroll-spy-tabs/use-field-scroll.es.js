import { escapeFieldSelector as e, getScrollParent as t, getViewportTop as n, overlayViewportAttribute as r } from "./scroll-utils.es.js";
import { useEffect as i, useRef as a, useState as o } from "react";
import { useMemoizedFn as s } from "ahooks";
var c = 200, l = (e) => new Promise((t) => {
	let n = () => {
		i.disconnect(), clearTimeout(a), t();
	}, i = new MutationObserver(() => {
		getComputedStyle(e).overflowY !== "hidden" && n();
	}), a = setTimeout(n, c);
	i.observe(e, {
		attributes: !0,
		attributeFilter: [
			r,
			"style",
			"class"
		]
	});
}), u = (e, t, r, i) => {
	let a = n(t), o = Math.max(0, e.getBoundingClientRect().top - a + t.scrollTop - i), s = Number.parseFloat(getComputedStyle(t).paddingBottom) || 0, c = 0;
	for (let e of t.children) {
		let n = Number.parseFloat(getComputedStyle(e).marginBottom) || 0, r = e.getBoundingClientRect().bottom - a + t.scrollTop + n;
		c = Math.max(c, r);
	}
	let l = Math.max(c + s, t.scrollHeight > t.clientHeight ? t.scrollHeight : 0) - r.getBoundingClientRect().height;
	return {
		top: o,
		holderHeight: o === 0 ? 0 : Math.max(0, o + t.clientHeight - l)
	};
};
function d({ activeKey: n, setActiveKey: r, segmentOptions: c, defaultWait: d = 300, segmentedTop: f = {
	top: 0,
	offsetTop: 96
}, headerRef: p, scrollOffset: m = 16, onScrollCommit: h, onScrollAbort: g }) {
	let [_, v] = o(0), y = a(null), b = a(null), x = a(0);
	return i(() => () => {
		x.current += 1;
	}, []), {
		scrollToSegment: s(async (i, a) => {
			let o = ++x.current;
			if (!n.includes(i) && (r([...n, i]), await new Promise((e) => {
				setTimeout(e, a?.wait ?? d);
			}), o !== x.current)) return;
			let s = c.find((e) => e.value === i);
			if (!s?.field) {
				o === x.current && y.current && g?.({ target: i });
				return;
			}
			if (await new Promise(requestAnimationFrame), o !== x.current) return;
			let _ = y.current;
			if (!_) return;
			let S = _.querySelector(`[data-field="${e(s.field)}"]`), C = b.current;
			if (!S || !C) {
				g?.({ target: i });
				return;
			}
			let w = p?.current, T = w && w.isConnected ? w.getBoundingClientRect().height : 0, E = T > 0, D = S.closest(".ant-collapse-item"), O = E && D && _.contains(D) ? D.querySelector(":scope > .ant-collapse-header") ?? D : S, k = t(O), A = u(O, k, C, E ? f.top + T + m : f.top + (a?.offsetTop ?? f.offsetTop));
			v(A.holderHeight), await new Promise(requestAnimationFrame), o === x.current && O.isConnected && A.top > 0 && k.hasAttribute("data-overlayscrollbars-viewport") && getComputedStyle(k).overflowY === "hidden" && await l(k), o === x.current && O.isConnected ? (h?.({
				target: i,
				expectedTop: A.top,
				viewport: k
			}), k.scrollTo({
				top: A.top,
				behavior: a?.behavior ?? "smooth"
			})) : o === x.current && g?.({ target: i });
		}),
		holderHeight: _,
		containerRef: y,
		holderRef: b
	};
}
//#endregion
export { d as default };
