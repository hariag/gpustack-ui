/* empty css         */
import "react";
import { jsx as e, jsxs as t } from "react/jsx-runtime";
import n from "classnames";
import r from "styled-components";
//#region src/lib/components/editor-wrap/index.tsx
var i = r.div`
  height: ${(e) => e.$height ? `${e.$height}px` : "auto"};
  display: flex;
  padding-block: 0;
  justify-content: space-between;
  align-items: center;
`, a = r.div`
  border-radius: var(--border-radius-mini);
  overflow: hidden;

  &.bordered {
    border: 1px solid var(--ant-color-border);
  }
  &.borderless {
    border: none;
  }
  .code-pre {
    margin-bottom: 0;
  }
  .scrollbar {
    .slider {
      border-radius: 6px;
    }
  }
`, o = ({ headerHeight: r = 40, header: o, children: s, variant: c = "borderless", styles: l = {} }) => /* @__PURE__ */ t(a, {
	style: { ...l.wrapper },
	className: n({
		bordered: c === "bordered",
		borderless: c === "borderless"
	}, "editor-wrap"),
	children: [o && /* @__PURE__ */ e(i, {
		$height: r,
		children: o
	}), /* @__PURE__ */ e("div", { children: s })]
});
//#endregion
export { o as default };
