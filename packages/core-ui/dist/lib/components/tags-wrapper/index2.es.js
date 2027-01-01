/* empty css         */
import e from "lodash";
import { useEffect as t, useRef as n, useState as r } from "react";
import { jsx as i, jsxs as a } from "react/jsx-runtime";
import { Dropdown as o, Tag as s } from "antd";
import { MoreOutlined as c } from "@ant-design/icons";
import l from "rc-resize-observer";
//#region src/lib/components/tags-wrapper/index.tsx
var u = (u) => {
	let { gap: d = 0, dataList: f, renderTag: p } = u, m = n(null), [h, g] = r({
		start: 0,
		end: f.length
	}), _ = n(null), v = n(null), y = n(0), b = n([]), x = () => {
		let e = _.current?.offsetWidth || 0, t = m.current?.childNodes, n = b.current;
		if (!n.length && t?.length && (n = Array.from(t).map((e, n) => n === t.length - 1 ? e.offsetWidth : e.offsetWidth + d), b.current = n), e === 0 || !n.length) return;
		v.current?.offsetWidth && (y.current = v.current?.offsetWidth + d);
		let r = 0, i = f.length;
		for (let t = 0; t < n.length; t++) {
			let a = n[t];
			if (r + y.current >= e) {
				i = t - 1 < 0 ? 0 : t - 1;
				break;
			}
			if (r += a, r >= e) {
				i = t;
				break;
			}
		}
		(h.start !== 0 || h.end !== i) && g({
			start: 0,
			end: i
		});
	}, S = (e) => {
		e.domEvent?.stopPropagation();
	};
	t(() => {
		m.current && x();
	}, [f, d]);
	let C = e.throttle(() => {
		x();
	}, 200);
	return /* @__PURE__ */ i(l, {
		onResize: C,
		children: /* @__PURE__ */ a("div", {
			className: "tags-wrapper",
			ref: _,
			children: [/* @__PURE__ */ i(l, {
				onResize: C,
				children: /* @__PURE__ */ i("div", {
					className: "tags-content",
					ref: m,
					style: { gap: d },
					children: e.map(e.slice(f, h.start, h.end), (e, t) => /* @__PURE__ */ i("span", { children: p?.(e, t) }, t))
				})
			}), h.end < f.length && /* @__PURE__ */ i(o, {
				trigger: ["hover"],
				classNames: { root: "tags-wrapper-dropdown" },
				menu: { items: e.map(e.slice(f, h.end), (e, t) => ({
					label: p?.(e, t),
					key: t,
					onClick: S
				})) },
				children: /* @__PURE__ */ i(s, {
					className: "more",
					variant: "outlined",
					style: { marginInline: h.end < 1 ? 0 : `${d}px 0` },
					ref: v,
					children: /* @__PURE__ */ i(c, { rotate: 90 })
				})
			})]
		})
	});
};
//#endregion
export { u as default };
