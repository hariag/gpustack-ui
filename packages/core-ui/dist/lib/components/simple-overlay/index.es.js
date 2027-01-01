import e from "../../hooks/useCoreUIContext.es.js";
/* empty css                                                                                                                */
import t, { useEffect as n } from "react";
import { jsx as r } from "react/jsx-runtime";
import i from "styled-components";
import a from "simplebar-react";
//#region src/lib/components/simple-overlay/index.tsx
var o = i.div`
  .simplebar-scrollbar::before {
    width: var(--scrollbar-size);
    background: var(--scrollbar-handle-bg);
  }
  &.dark {
    .simplebar-scrollbar::before {
      width: var(--scrollbar-size);
      background: var(--scrollbar-handle-light-bg);
    }
  }
`, s = ({ height: i, children: s, style: c, disableTrigger: l, onScrollEnd: u }) => {
	let { config: d } = e(), { isDarkTheme: f } = d, p = t.useRef(null);
	return n(() => {
		let e = (e) => {
			let t = p.current?.getScrollElement(), n = t.scrollHeight, r = t.clientHeight, i = t.scrollTop;
			n - r - i <= 20 && !l && u?.(e);
		};
		return p.current?.getScrollElement().addEventListener("scroll", e), () => {
			p.current?.getScrollElement().removeEventListener("scroll", e);
		};
	}, [
		i,
		l,
		u
	]), /* @__PURE__ */ r(o, {
		className: f ? "dark" : "light",
		children: /* @__PURE__ */ r(a, {
			ref: p,
			style: {
				height: i,
				...c
			},
			children: s
		})
	});
};
//#endregion
export { s as default };
