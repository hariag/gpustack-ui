import e from "../../../assets/images/img_fallback.es.js";
import t from "./index.module.es.js";
import { round as n } from "lodash";
import { useCallback as r, useEffect as i, useState as a } from "react";
import { jsx as o, jsxs as s } from "react/jsx-runtime";
import { Image as c, Space as l } from "antd";
import { DownloadOutlined as u, EyeOutlined as d, RotateLeftOutlined as f, RotateRightOutlined as p, SwapOutlined as m, UndoOutlined as h, ZoomInOutlined as g, ZoomOutOutlined as _ } from "@ant-design/icons";
//#region src/lib/components/auto-image/index.tsx
var v = (v) => {
	let { height: y = 100, width: b, autoSize: x, preview: S = !0, ...C } = v, [w, T] = a(b || 0), [E, D] = a(!1), O = r((e) => new Promise((t) => {
		let r = new Image();
		r.onload = () => {
			t({ ratio: n(r.width / r.height, 2) });
		}, r.onerror = () => {
			t({ ratio: 1 });
		}, r.src = e;
	}), []), k = r(async () => {
		if (x) return;
		let { ratio: e } = await O(v.src || "");
		if (typeof y == "number") T(y * e);
		else throw Error("Height must be a number");
	}, [
		O,
		y,
		v.src
	]), A = r(() => {
		let e = v.src || "", t = Date.now() + "", n = document.createElement("a");
		n.href = e, n.download = t, document.body.appendChild(n), n.click(), n.remove();
	}, [v.src]), j = r(() => {
		v.onLoad?.(), D(!1);
	}, [v.onLoad]), M = r((t) => {
		D(!0), t.target.src = e;
	}, []);
	return i(() => {
		k();
	}, [k]), i(() => {
		T(b || 0);
	}, [b]), /* @__PURE__ */ o(c, {
		...C,
		height: E ? "auto" : y,
		width: E ? "100%" : w,
		onError: M,
		onLoad: j,
		fallback: e,
		crossOrigin: "anonymous",
		preview: S && !E && {
			mask: /* @__PURE__ */ o(d, {}),
			actionsRender: (e, { transform: { scale: n }, actions: { onFlipY: r, onFlipX: i, onRotateLeft: a, onRotateRight: c, onZoomOut: d, onZoomIn: v, onReset: y } }) => /* @__PURE__ */ s(l, {
				size: 12,
				className: t["toolbar-wrapper"],
				children: [
					/* @__PURE__ */ o(u, { onClick: A }),
					/* @__PURE__ */ o(m, {
						rotate: 90,
						onClick: r
					}),
					/* @__PURE__ */ o(m, { onClick: i }),
					/* @__PURE__ */ o(f, { onClick: a }),
					/* @__PURE__ */ o(p, { onClick: c }),
					/* @__PURE__ */ o(_, {
						disabled: n === 1,
						onClick: d
					}),
					/* @__PURE__ */ o(g, {
						disabled: n === 50,
						onClick: v
					}),
					/* @__PURE__ */ o(h, { onClick: y })
				]
			})
		}
	});
};
//#endregion
export { v as default };
