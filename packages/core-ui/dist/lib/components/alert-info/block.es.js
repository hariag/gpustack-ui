import e from "../overlay-scroller/index.es.js";
import "react";
import { Fragment as t, jsx as n, jsxs as r } from "react/jsx-runtime";
import { Typography as i } from "antd";
import { CheckCircleFilled as a, LoadingOutlined as o, WarningFilled as s } from "@ant-design/icons";
import { createStyles as c } from "antd-style";
import l from "classnames";
import u from "styled-components";
//#region src/lib/components/alert-info/block.tsx
var d = c(({ token: e, css: t }) => ({ alertBlockInfo: t`
      padding-block: 6px;
      padding-inline: 10px 16px;
      position: relative;
      padding-left: 32px;
      text-align: left;
      border-radius: ${e.borderRadiusLG}px;
      margin: 0;
      border: 1px solid transparent;
      .ant-typography {
        margin-bottom: 0;
      }

      &.danger {
        border-color: ${e.colorErrorBorder};
        background-color: ${e.colorErrorBg};
      }

      &.warning {
        border-color: ${e.colorWarningBorder};
        background-color: ${e.colorWarningBg};
      }

      &.transition {
        color: ${e.geekblue7};
        background: ${e.geekblue1};
        border-color: ${e.geekblue3};
      }

      &.success {
        border: 1px solid ${e.colorSuccess};
        color: ${e.colorSuccessText};
        background: ${e.colorSuccessBg};

        .content.success {
          font-weight: var(--font-weight-normal);
        }
      }
      .title {
        position: absolute;
        left: 0;
        top: 0;
        display: flex;
        height: 32px;
        padding: 5px 10px;
        border-radius: ${e.borderRadius}px ${e.borderRadius}px 0 0;

        .info-icon {
          &.danger {
            color: ${e.colorErrorText};
          }

          &.warning {
            color: ${e.colorWarningText};
          }

          &.transition {
            color: ${e.geekblue7};
          }

          &.success {
            color: ${e.colorSuccessText};
          }
        }

        .text {
          font-weight: var(--font-weight-semibold);
        }
      }
    ` })), f = u.div`
  font-weight: 600;
  color: var(--ant-color-text);
`, p = u.div`
  word-break: break-word;
  color: ${(e) => e.$hasTitle ? "var(--ant-color-text-secondary)" : "var(--ant-color-text)"};
  white-space: pre-line;
`, m = (c) => {
	let { message: u, type: m, rows: h = 1, ellipsis: g, style: _, title: v, contentStyle: y, icon: b, maxHeight: x = 86, overlayScrollerProps: S = {} } = c, { styles: C } = d(), w = () => n(m === "transition" ? o : m === "success" ? a : s, {});
	return /* @__PURE__ */ n(t, { children: u ? /* @__PURE__ */ n("div", {
		className: l(C.alertBlockInfo, m),
		style: { ..._ },
		children: /* @__PURE__ */ r(i.Paragraph, {
			ellipsis: g ?? {
				rows: h,
				tooltip: u
			},
			children: [
				/* @__PURE__ */ n("div", {
					className: l("title", m),
					children: /* @__PURE__ */ n("span", {
						className: l("info-icon", m),
						children: b ?? w()
					})
				}),
				v && /* @__PURE__ */ n(f, {
					className: "title-text",
					children: v
				}),
				/* @__PURE__ */ n(e, {
					maxHeight: x,
					style: { ...y },
					...S,
					children: /* @__PURE__ */ n(p, {
						$hasTitle: !!v,
						className: l("content", m),
						children: u
					})
				})
			]
		})
	}) : null });
};
//#endregion
export { m as default };
