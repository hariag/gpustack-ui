import e from "../../hooks/useIntl.es.js";
import { debounce as t, round as n } from "lodash";
import { useCallback as r, useRef as i } from "react";
import { Fragment as a, jsx as o } from "react/jsx-runtime";
import { Button as s, Tooltip as c, Upload as l, message as u } from "antd";
import { PictureOutlined as d } from "@ant-design/icons";
import "antd/es/upload";
//#region src/lib/components/upload-image/index.tsx
var f = [
	"image/png",
	"image/jpg",
	"image/jpeg"
], p = ({ handleUpdateImgList: p, multiple: m = !0, drag: h = !1, disabled: g = !1, children: _, icon: v, title: y, accept: b = f.join(","), size: x = "small", maxSize: S, width: C, height: w, verifySize: T = !1 }) => {
	let E = e(), D = i(null), O = E.formatMessage({ id: "playground.img.upload" }), k = typeof y == "string" ? y : O, A = r((e) => {
		let t = b.split(",").map((e) => e.trim());
		return t.includes(e.type) ? S !== void 0 && e.size > S * 1024 ? (u.error(E.formatMessage({ id: "common.file.size.limit" }, { size: `${S}KB` })), !1) : !0 : (u.error(E.formatMessage({ id: "common.file.format.limit" }, { formats: t.join(", ") })), !1);
	}, [b, S]), j = r((e) => new Promise((t) => {
		let r = new Image();
		r.onload = () => {
			t({
				rawWidth: n(r.width, 0),
				rawHeight: n(r.height, 0)
			});
		}, r.onerror = () => {
			t({
				rawWidth: 0,
				rawHeight: 0
			});
		}, r.src = e;
	}), []), M = r((e) => new Promise((t, n) => {
		let r = new FileReader();
		r.readAsDataURL(e), r.onload = () => t(r.result), r.onerror = (e) => n(e);
	}), []), N = t((e) => {
		p(e);
	}, 300), P = r(async (e) => {
		let { fileList: t } = e, n = await Promise.all(t.map(async (e) => {
			if (e.originFileObj && !e.url) {
				let t = await M(e.originFileObj), { rawWidth: n, rawHeight: r } = await j(t);
				if (C !== void 0 && n !== C && T) return u.error(E.formatMessage({ id: "common.image.limit.width" }, { width: `${C}px` })), null;
				if (w !== void 0 && r !== w && T) return u.error(E.formatMessage({ id: "common.image.limit.height" }, { height: `${w}px` })), null;
				e.url = t, e.rawWidth = n, e.rawHeight = r;
			}
			return e;
		}));
		n.length > 0 && N(n.filter((e) => e?.url).map((e) => ({
			dataUrl: e.url,
			uid: e.uid,
			rawWidth: e.rawWidth,
			rawHeight: e.rawHeight
		})));
	}, [
		N,
		M,
		C,
		w
	]);
	return /* @__PURE__ */ o(a, { children: o(h ? l.Dragger : l, {
		ref: D,
		accept: b,
		multiple: m,
		action: "/",
		fileList: [],
		beforeUpload: (e) => A(e) ? !1 : l.LIST_IGNORE,
		onChange: P,
		children: _ ?? /* @__PURE__ */ o(c, {
			title: y ?? O,
			children: /* @__PURE__ */ o(s, {
				disabled: g,
				size: x,
				type: "text",
				icon: v ?? /* @__PURE__ */ o(d, {}),
				"aria-label": k
			})
		})
	}) });
};
//#endregion
export { p as default };
