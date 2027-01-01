import "react";
import { jsx as e, jsxs as t } from "react/jsx-runtime";
import { Radio as n } from "antd";
import { createStyles as r } from "antd-style";
//#region src/lib/components/card-radio-group/index.tsx
var i = r(({ css: e, token: t }) => ({
	group: e`
    display: flex;
    gap: 16px;
    width: 100%;
  `,
	grid: e`
    display: grid;
    gap: 16px;
    width: 100%;
  `,
	card: e`
    position: relative;
    flex: 1;
    min-width: 0;
    display: flex;
    align-items: flex-start;
    gap: 8px;
    padding: 12px 16px;
    border: 1px solid ${t.colorBorder};
    border-radius: ${t.borderRadiusLG}px;
    background-color: ${t.colorBgContainer};
    cursor: pointer;
    transition:
      border-color 0.2s,
      background-color 0.2s;

    &:hover {
      border-color: ${t.colorPrimaryHover};
    }
  `,
	cardActive: e`
    border-color: ${t.colorPrimary};
    background-color: ${t.colorPrimaryBg};

    &:hover {
      border-color: ${t.colorPrimary};
    }
  `,
	cardActiveGhost: e`
    background-color: ${t.colorBgContainer};
  `,
	cardDisabled: e`
    cursor: not-allowed;
    opacity: 0.6;

    &:hover {
      border-color: ${t.colorBorder};
    }
  `,
	radio: e`
    /* Strip the wrapper's trailing margin so the flex gap owns the
       spacing. */
    margin-top: 0px;
    margin-inline-end: 0;
    pointer-events: none;

    .ant-radio {
      border-width: 1.5px;
    }
  `,
	content: e`
    display: flex;
    flex-direction: column;
    gap: 4px;
    min-width: 0;
  `,
	title: e`
    font-weight: 500;
    line-height: 1.4;
    color: ${t.colorText};
  `,
	desc: e`
    font-size: 12px;
    line-height: 1.5;
    color: ${t.colorTextSecondary};
  `,
	badge: e`
    position: absolute;
    top: 8px;
    right: 8px;
    /* Let the card own the click; the badge is decorative. */
    pointer-events: none;
  `
}));
function a(r) {
	let { value: a, onChange: o, options: s = [], disabled: c, columns: l, ghost: u, className: d, styles: f, classNames: p } = r, { styles: m, cx: h } = i(), g = (e) => {
		c || e.disabled || e.value === a || o?.(e.value);
	};
	return /* @__PURE__ */ e("div", {
		role: "radiogroup",
		className: h(l ? m.grid : m.group, d, p?.root),
		style: {
			...l ? { gridTemplateColumns: `repeat(${l}, minmax(0, 1fr))` } : void 0,
			...f?.root
		},
		children: s.map((r) => {
			let i = r.value === a, o = c || r.disabled;
			return /* @__PURE__ */ t("div", {
				role: "radio",
				"aria-checked": i,
				"aria-disabled": o,
				tabIndex: o ? -1 : 0,
				className: h(m.card, {
					[m.cardActive]: i,
					[m.cardActiveGhost]: i && u,
					[m.cardDisabled]: o
				}, p?.card),
				style: f?.card,
				onClick: () => g(r),
				onKeyDown: (e) => {
					(e.key === "Enter" || e.key === " ") && (e.preventDefault(), g(r));
				},
				children: [
					r.badge != null && /* @__PURE__ */ e("div", {
						className: h(m.badge, p?.badge),
						style: f?.badge,
						children: r.badge
					}),
					/* @__PURE__ */ e(n, {
						checked: i,
						disabled: o,
						className: h(m.radio, p?.radio),
						style: f?.radio,
						onChange: () => {}
					}),
					/* @__PURE__ */ t("div", {
						className: h(m.content, p?.content),
						style: f?.content,
						children: [/* @__PURE__ */ e("div", {
							className: h(m.title, p?.title),
							style: f?.title,
							children: r.label
						}), r.description != null && /* @__PURE__ */ e("div", {
							className: h(m.desc, p?.description),
							style: f?.description,
							children: r.description
						})]
					})
				]
			}, r.value);
		})
	});
}
//#endregion
export { a as default };
