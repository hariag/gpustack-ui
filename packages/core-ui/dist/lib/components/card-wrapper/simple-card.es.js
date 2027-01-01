import "react";
import { jsx as e, jsxs as t } from "react/jsx-runtime";
import { createStyles as n } from "antd-style";
import r from "styled-components";
//#region src/lib/components/card-wrapper/simple-card.tsx
var i = r.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  height: 100%;
  gap: 16px;
`, a = n(({ css: e, token: t }) => ({ wrapper: e`
    display: flex;
    flex-direction: column;
    width: 100%;
    height: 100%;
    background: ${t.colorBgContainer};
    border-radius: ${t.borderRadius}px;
    padding: ${t.padding}px;
    justify-content: center;
    align-items: center;
    gap: ${t.padding}px;
    &.bordered {
      border: 1px solid ${t.colorBorder};
    }
    .title {
      font-size: ${t.fontSize}px;
      font-weight: var(--font-weight-semibold);
    }
    .content {
      display: flex;
      justify-content: center;
      align-items: center;
      font-size: ${t.fontSize}px;
      color: ${t.colorTextSecondary};
      gap: 8px;
      .icon {
        display: inline-block;
        width: 10px;
        height: 10px;
        gap: 10px;
        &.roundRect {
          border-radius: 2px;
        }
        &.circle {
          border-radius: 50%;
        }
      }
    }
  ` })), o = (n) => {
	let { styles: r, cx: i } = a(), { title: o, content: s, style: c, bordered: l, iconType: u, color: d } = n;
	return /* @__PURE__ */ t("div", {
		className: i({ bordered: l }, r.wrapper),
		style: c,
		children: [/* @__PURE__ */ e("div", {
			className: "title",
			children: o
		}), /* @__PURE__ */ t("div", {
			className: "content",
			children: [u && /* @__PURE__ */ e("span", {
				className: i([u], "icon"),
				style: { backgroundColor: d || "transparent" }
			}), /* @__PURE__ */ e("span", { children: s })]
		})]
	});
}, s = (t) => {
	let { dataList: n, bordered: r, styles: a } = t;
	return /* @__PURE__ */ e(i, {
		style: {
			height: t.height || "100%",
			...a?.wrapper
		},
		children: n.map((t, n) => /* @__PURE__ */ e(o, {
			title: t.label,
			content: t.value,
			bordered: r,
			color: t.color,
			iconType: t.iconType,
			style: { ...a?.item }
		}, n))
	});
};
//#endregion
export { s as default };
