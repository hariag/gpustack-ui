import "react";
import { jsx as e, jsxs as t } from "react/jsx-runtime";
import n from "classnames";
import r from "styled-components";
//#region src/lib/components/templates/card.tsx
var i = r.div.attrs({ className: "template-card-wrapper" })`
  overflow: hidden;
  display: flex;
  padding: 16px 16px;
  justify-content: flex-start;
  align-items: center;
  border: 1px solid var(--ant-color-border);
  border-radius: var(--ant-border-radius-lg);
  cursor: default;
  width: 100%;
  &.clickable:hover:not(.disabled) {
    background-color: var(--ant-color-fill-tertiary);
    transition: background-color 0.2s ease;
  }

  &.hoverable:hover:not(.disabled) {
    background-color: var(--ant-color-fill-tertiary);
    transition: background-color 0.2s ease;
  }

  &.ghost {
    background-color: transparent;
  }

  &.active {
    background-color: var(--ant-color-fill-tertiary);
  }

  &.clickable:not(.disabled) {
    cursor: pointer;
  }

  // Keyboard users need to SEE the tab stop the role/tabIndex above created.
  // focus-visible rather than focus, so the ring stays off mouse clicks.
  &:focus-visible {
    outline: 2px solid var(--ant-color-primary);
    outline-offset: 2px;
  }

  &.disabled {
    cursor: default;
    opacity: 0.6;
    pointer-events: none;
    border-style: dashed;
  }
`, a = r.div.attrs({ className: "template-card-content" })`
  width: 100%;
  flex: 1;
  color: var(--ant-color-text-tertiary);
`, o = r.div.attrs({ className: "template-card-inner" })`
  display: flex;
  width: 100%;
  flex-direction: column;
  justify-content: flex-start;
  gap: 8px;
  height: 100%;
`, s = r.div.attrs({ className: "template-card-icon" })`
  display: flex;
  align-items: center;
  margin-right: 16px;
  font-size: 32px;
`, c = r.div.attrs({ className: "template-card-header" })`
  font-weight: var(--font-weight-medium);
  font-size: var(--font-size-base);
  display: flex;
  align-items: center;
  justify-content: space-between;
`, l = (r) => {
	let { className: l, height: u, children: d, clickable: f = !0, ghost: p = !1, header: m, footer: h, icon: g, active: _, disabled: v, hoverable: y, onClick: b } = r, x = () => {
		v || !f || b?.();
	}, S = f && !v;
	return /* @__PURE__ */ t(i, {
		className: n(l, {
			clickable: f,
			hoverable: y,
			active: _,
			disabled: v,
			ghost: p
		}),
		style: { height: u || "180px" },
		onClick: x,
		role: S ? "button" : void 0,
		"aria-label": S ? r["aria-label"] : void 0,
		"aria-pressed": S ? r["aria-pressed"] : void 0,
		tabIndex: S ? 0 : void 0,
		onKeyDown: S ? (e) => {
			S && (e.key !== "Enter" && e.key !== " " || e.target === e.currentTarget && (e.preventDefault(), b?.()));
		} : void 0,
		children: [g && /* @__PURE__ */ e(s, { children: g }), /* @__PURE__ */ t(o, { children: [
			m && /* @__PURE__ */ e(c, { children: m }),
			d && /* @__PURE__ */ e(a, { children: d }),
			h
		] })]
	});
};
//#endregion
export { l as default };
