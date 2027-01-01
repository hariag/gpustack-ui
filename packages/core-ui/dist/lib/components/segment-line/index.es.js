import "react";
import { jsx as e } from "react/jsx-runtime";
import { Segmented as t } from "antd";
import n from "styled-components";
//#region src/lib/components/segment-line/index.tsx
var r = {
	color: "var(--color-white-tertiary)",
	itemColorHover: "var(--color-white-secondary)",
	itemSelectedColor: "var(--color-white-primary)",
	thumbBgColor: "var(--color-white-primary)",
	fontWeight: 400
}, i = {
	color: "var(--ant-segmented-item-color)",
	itemColorHover: "var(--ant-segmented-item-hover-color)",
	itemSelectedColor: "var(--ant-segmented-item-selected-color)",
	thumbBgColor: "var(--ant-color-primary)",
	fontWeight: 500
}, a = n.div`
  .ant-segmented.segment-line {
    padding: 0;
    background-color: transparent;
    color: ${(e) => e.$theme.color};
    font-weight: ${(e) => e.$theme.fontWeight};
    border: none;
    box-shadow: none;
    height: ${(e) => e.$height}px;
    display: flex;
    align-items: center;
    .ant-segmented-group {
      gap: 16px;
      height: 100%;
    }
    .ant-segmented-item:hover {
      color: ${(e) => e.$theme.itemColorHover};
    }
    .ant-segmented-thumb {
      height: 2px;
      padding: 0px;
      bottom: 0px;
      top: unset;
      background-color: ${(e) => e.$theme.thumbBgColor} !important;
    }
    .ant-segmented-item-label {
      display: flex;
      align-items: center;
      padding: 0;
      font-size: var(--font-size-small);
    }
    .ant-segmented-item {
      background-color: transparent;
      padding-bottom: 2px;
      display: flex;
      align-items: center;
      &::after {
        background-color: ${(e) => e.$theme.thumbBgColor} !important;
        width: 100%;
        height: 0px;
        border-radius: 2px;
        bottom: 0px;
        top: unset;
        opacity: 1;
      }
    }

    .ant-segmented-item-selected {
      background-color: transparent;
      box-shadow: none;
      color: ${(e) => e.$theme.itemSelectedColor};
      &::after {
        height: 2px;
        opacity: 1;
      }
    }
  }
  &.with-title .ant-segmented.segment-line {
    .ant-segmented-item.ant-segmented-item-selected::after {
      display: none;
    }
  }
`, o = (n) => {
	let { height: o = 32, size: s = "small", options: c = [], className: l = "segment-line", theme: u = "dark", showTitle: d = !1, ...f } = n;
	return /* @__PURE__ */ e(a, {
		className: d ? "with-title" : "",
		$height: o,
		$theme: u === "dark" ? r : i,
		children: /* @__PURE__ */ e(t, {
			...f,
			size: s,
			options: c,
			className: l
		})
	});
};
//#endregion
export { o as default };
