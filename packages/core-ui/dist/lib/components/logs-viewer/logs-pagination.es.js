import e from "../../hooks/useIntl.es.js";
import { parsePageInput as t } from "./logs-paging.es.js";
/* empty css                     */
import { useEffect as n, useRef as r, useState as i } from "react";
import { Fragment as a, jsx as o, jsxs as s } from "react/jsx-runtime";
import { Button as c, Tooltip as l } from "antd";
import { DownOutlined as u, UpOutlined as d, VerticalLeftOutlined as f } from "@ant-design/icons";
//#region src/lib/components/logs-viewer/logs-pagination.tsx
var p = (p) => {
	let { page: m, disabled: h, resetKey: g, total: _, pageSize: v, onNext: y, onPrev: b, onBackend: x, onToFirst: S, onJump: C } = p, w = e(), [T, E] = i(String(m)), [D, O] = i(!1), k = r(!1);
	n(() => {
		D || E(String(m));
	}, [m, g]);
	let A = () => {
		b?.();
	}, j = () => {
		y?.();
	}, M = (e) => {
		if (e.key !== "Enter") return;
		let n = t(T, _);
		if (n === null) {
			E(String(m));
			return;
		}
		k.current = !0, e.currentTarget.blur(), C?.(n);
	}, N = w.formatMessage({ id: "models.logs.pagination.jump" });
	return /* @__PURE__ */ s("div", {
		className: "pagination",
		children: [
			/* @__PURE__ */ s(a, { children: [/* @__PURE__ */ o(l, {
				title: w.formatMessage({ id: "models.logs.pagination.first" }),
				placement: "left",
				children: /* @__PURE__ */ o(c, {
					disabled: h,
					onClick: S,
					type: "text",
					shape: "circle",
					style: {
						color: "rgba(255,255,255,.7)",
						marginBottom: 10
					},
					"aria-label": w.formatMessage({ id: "models.logs.pagination.first" }),
					children: /* @__PURE__ */ o(f, { rotate: -90 })
				})
			}), /* @__PURE__ */ o(l, {
				placement: "left",
				title: w.formatMessage({ id: "models.logs.pagination.prev" }, { lines: v }),
				children: /* @__PURE__ */ o(c, {
					disabled: h,
					onClick: A,
					type: "text",
					shape: "circle",
					style: { color: "rgba(255,255,255,.7)" },
					"aria-label": w.formatMessage({ id: "common.button.prev" }),
					children: /* @__PURE__ */ o(d, {})
				})
			})] }),
			/* @__PURE__ */ s("span", {
				className: "pages",
				children: [/* @__PURE__ */ o(l, {
					placement: "left",
					title: N,
					children: /* @__PURE__ */ o("input", {
						disabled: h,
						className: "curr",
						value: T,
						inputMode: "numeric",
						"aria-label": N,
						onChange: (e) => E(e.target.value),
						onKeyDown: M,
						onFocus: () => O(!0),
						onBlur: () => {
							O(!1), k.current ? k.current = !1 : E(String(m));
						}
					})
				}), /* @__PURE__ */ s("span", {
					className: "total",
					children: ["/ ", _]
				})]
			}),
			m < _ && /* @__PURE__ */ s(a, { children: [/* @__PURE__ */ o(l, {
				placement: "left",
				title: w.formatMessage({ id: "models.logs.pagination.next" }, { lines: v }),
				children: /* @__PURE__ */ o(c, {
					disabled: h,
					onClick: j,
					type: "text",
					shape: "circle",
					style: { color: "rgba(255,255,255,.7)" },
					"aria-label": w.formatMessage({ id: "common.button.next" }),
					children: /* @__PURE__ */ o(u, {})
				})
			}), /* @__PURE__ */ o(l, {
				title: w.formatMessage({ id: "models.logs.pagination.last" }),
				placement: "left",
				children: /* @__PURE__ */ o(c, {
					disabled: h,
					onClick: x,
					type: "text",
					shape: "circle",
					style: {
						color: "rgba(255,255,255,.7)",
						marginTop: 10
					},
					"aria-label": w.formatMessage({ id: "models.logs.pagination.last" }),
					children: /* @__PURE__ */ o(f, { rotate: 90 })
				})
			})] })
		]
	});
};
//#endregion
export { p as default };
