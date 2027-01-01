import e from "../components/label-info2.es.js";
import "react";
import { jsx as t, jsxs as n } from "react/jsx-runtime";
import { theme as r } from "antd";
import i from "classnames";
import a from "styled-components";
//#region src/lib/components/form/wrapper/index.tsx
var o = a.div`
  position: relative;
  display: flex;
  justify-content: flex-start;
  align-items: center;
  height: 54px;
  border-width: var(--ant-line-width);
  border-style: var(--ant-line-type);
  border-color: var(--ant-color-border);
  border-radius: var(--border-radius-lg);
  background-color: var(--ant-color-bg-container);
  &.borderless {
    border: none;
    box-shadow: none;
  }
  &.filled {
    border: none;
    box-shadow: none;
  }
  &.borderless:focus-within {
    border: none;
    box-shadow: none;
  }
  &:hover {
    border-color: var(--ant-input-hover-border-color);
    transition: all 0.2s ease;
  }
  &:focus-within:not(.no-focus, .borderless) {
    border-color: var(--ant-input-active-border-color);
    box-shadow: var(--ant-input-active-shadow);
    outline: 0;
    background-color: var(--ant-input-active-bg);
  }
  &.validate-status-error:not(.seal-select-wrapper) {
    border-width: var(--ant-line-width);
    border-style: var(--ant-line-type);
    border-color: var(--ant-color-error);

    &:hover {
      border-color: var(--ant-color-error-border-hover);
    }

    &:focus-within {
      border-color: var(--ant-color-error);
    }
  }
  &.seal-input-wrapper-disabled {
    background-color: var(--ant-color-bg-container-disabled);
    cursor: not-allowed;

    &:hover {
      border-color: var(--ant-color-border);

      .ant-input-search-button {
        border-color: var(--ant-color-border) !important;
        color: var(--ant-color-text-description) !important;
      }
    }
  }
`, s = a.div.attrs((e) => ({ className: i({
	__wrapper__: !0,
	"no-wrapper-style": e.$noWrapperStyle,
	"no-label": e.$nolabel
}) }))`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  flex: 1;
  padding-block: 20px 0;
  max-width: 100%;
  &:hover {
    .ant-input-number-handler-wrap {
      width: 34px !important;
    }
  }
  &.no-wrapper-style {
    padding-block: 0;
  }
  &.no-label {
    padding-block: 0;
  }
`, c = a.div.attrs((e) => ({ className: i({
	"isfoucs-has-value": e.$isFocus,
	"blur-no-value": !e.$isFocus,
	"has-prefix": e.$hasPrefix
}) }))`
  position: absolute;
  left: ${14}px;
  color: rgba(0, 0, 0, 45%);
  font-size: var(--font-size-base);
  line-height: 1;
  pointer-events: all;
  display: flex;
  width: max-content;
  z-index: 5;

  &.isfoucs-has-value {
    top: 10px;
    transition: all 0.2s var(--seal-transition-func);
  }

  &.blur-no-value {
    top: 20px;
    transition: all 0.2s var(--seal-transition-func);
  }

  &.has-prefix {
    top: 10px !important;
  }
`, l = a.div.attrs({ className: "__inner__" })`
  width: 100%;
  display: flex;
`, u = a.div`
  position: absolute;
  right: 12px;
  top: 8px;
  z-index: 10;
`, d = a.div`
  position: relative;
  border-radius: 0 var(--ant-border-radius) var(--ant-border-radius) 0;
  color: var(--ant-color-text-tertiary);
  font-size: var(--font-size-base);
  padding-inline: calc(var(--ant-padding-sm) - 1px);
  height: 100%;
  display: flex;
  align-items: center;
  background-color: var(--ant-color-fill-secondary);
`, f = ({ children: a, label: f, isFocus: p, status: m, className: h, disabled: g, classList: _, description: v, required: y, extra: b, variant: x, addAfter: S, hasPrefix: C, noWrapperStyle: w, labelExtra: T, onClick: E }) => {
	let { token: D } = r.useToken();
	return /* @__PURE__ */ n(o, {
		className: i(m ? `validate-status-${m}` : "", h, _, x, {
			"seal-input-wrapper-addafter": S,
			"seal-input-wrapper-disabled": g
		}),
		style: {
			"--ant-line-width": "1px",
			"--ant-line-type": "solid",
			"--ant-color-border": D.colorBorder,
			"--ant-color-bg-container": D.colorBgContainer,
			"--ant-color-bg-container-disabled": D.colorBgContainerDisabled,
			"--ant-color-error": D.colorError,
			"--ant-input-hover-border-color": D.colorPrimaryHover,
			"--ant-color-error-border-hover": D.colorErrorBorderHover,
			"--ant-input-active-border-color": D.colorPrimary,
			"--ant-input-active-shadow": `0 0 0 2px ${D.controlOutline}`,
			"--ant-input-active-bg": D.colorBgContainer
		},
		children: [/* @__PURE__ */ n(s, {
			$noWrapperStyle: w,
			$nolabel: !f,
			onClick: E,
			children: [
				f && /* @__PURE__ */ t(c, {
					$isFocus: p,
					$hasPrefix: C,
					onClick: E,
					className: "label-wrapper",
					children: /* @__PURE__ */ t(e, {
						label: f,
						required: y,
						description: v,
						labelExtra: T
					})
				}),
				b && /* @__PURE__ */ t(u, { children: b }),
				/* @__PURE__ */ t(l, { children: a })
			]
		}), S && /* @__PURE__ */ t(d, { children: S })]
	});
};
//#endregion
export { f as default };
