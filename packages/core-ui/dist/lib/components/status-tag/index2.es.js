import { StatusColorMap as e } from "../../config/index.es.js";
import { TooltipOverlayScroller as t } from "../overlay-scroller/index.es.js";
import n from "../copy-button/index.es.js";
/* empty css            */
/* empty css         */
import r from "lodash";
import { useMemo as i } from "react";
import { Fragment as a, jsx as o, jsxs as s } from "react/jsx-runtime";
import { Button as c, Divider as l, Tooltip as u } from "antd";
import { InfoCircleOutlined as d } from "@ant-design/icons";
import f from "classnames";
import p from "styled-components";
//#region src/lib/components/status-tag/index.tsx
var m = p.span`
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`, h = /<a (.*?)>(.*?)<\/a>/g, g = ({ style: p, statusValue: g, download: _, extra: v, actions: y = [], maxTooltipWidth: b = 250, suffix: x, variant: S = "outlined" }) => {
	let { text: C, status: w } = g, T = i(() => e[w], [w]), E = i(() => S === "outlined" ? T?.outline ?? T?.text : T?.text, [S, T]), D = i(() => S === "outlined" ? {
		backgroundColor: "transparent",
		border: `1px solid ${T?.border || T?.outlineBorder || E}`
	} : {
		backgroundColor: T?.bg,
		border: T?.border ? `1px solid ${T.border}` : "none"
	}, [
		S,
		T,
		E
	]), O = i(() => g.message ? h.test(g.message || "") : !1, [g.message]), k = i(() => g.message ? g.message?.match(h) ? g.message?.replace(h, "<a $1 target=\"_blank\">$2</a>") : g.message : "", [g.message]), A = () => {
		let e = _?.percent || 0;
		return _ && e > 0 && e <= 100 ? /* @__PURE__ */ s(a, { children: [/* @__PURE__ */ s("span", {
			className: "progress",
			children: [r.round(_?.percent, 0) || 0, "%"]
		}), /* @__PURE__ */ o("span", {
			className: "download",
			style: { width: `${r.round(e, 0)}%` }
		})] }) : /* @__PURE__ */ o(m, { children: C });
	}, j = /* @__PURE__ */ s("div", {
		className: "status-content-wrapper",
		children: [/* @__PURE__ */ s("div", {
			className: "copy-button-wrapper",
			children: [/* @__PURE__ */ o(n, {
				style: { color: "rgba(255,255,255,.8)" },
				text: k || "",
				size: "small"
			}), y?.map((e) => /* @__PURE__ */ s("div", { children: [/* @__PURE__ */ o(l, { style: {
				marginBlock: 5,
				borderColor: "rgba(255,255,255,.5)"
			} }), /* @__PURE__ */ o(u, {
				title: e.label,
				placement: "right",
				children: /* @__PURE__ */ o(c, {
					size: "small",
					type: "text",
					style: {
						color: "rgba(255,255,255,.8)",
						padding: 1
					},
					onClick: e.onClick,
					children: /* @__PURE__ */ o("span", {
						className: "font-size-14",
						children: e.icon
					})
				})
			}, e.key)] }, e.key))]
		}), /* @__PURE__ */ s("div", {
			style: {
				width: "max-content",
				maxWidth: b,
				whiteSpace: "pre-wrap",
				wordBreak: "break-word"
			},
			children: [O ? /* @__PURE__ */ o("span", { dangerouslySetInnerHTML: { __html: k } }) : k, v && /* @__PURE__ */ o("span", {
				className: "m-l-5",
				children: v
			})]
		})]
	});
	return /* @__PURE__ */ o("span", {
		className: f("status-tag", { download: _?.percent }),
		style: {
			color: E,
			...D,
			...p
		},
		children: g.message ? /* @__PURE__ */ o(t, {
			title: j,
			scrollbars: { autoHide: "never" },
			toolTipProps: { destroyOnHidden: !0 },
			children: /* @__PURE__ */ s("span", {
				className: "txt err",
				children: [
					/* @__PURE__ */ o(d, {}),
					A(),
					x && /* @__PURE__ */ o("span", { children: x })
				]
			})
		}) : /* @__PURE__ */ s("span", {
			className: "txt",
			children: [A(), x && /* @__PURE__ */ o("span", { children: x })]
		})
	});
};
//#endregion
export { g as default };
