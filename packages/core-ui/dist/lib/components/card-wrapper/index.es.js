import { jsx as e } from "react/jsx-runtime";
import t from "styled-components";
//#region src/lib/components/card-wrapper/index.tsx
var n = t.div`
  border-radius: var(--border-radius-lg);
  background-color: var(--ant-color-bg-container);
  box-shadow: none;
  padding: 8px 16px;
  border: 1px solid var(--ant-color-border);
`, r = (t) => {
	let { children: r, style: i, className: a, ...o } = t;
	return /* @__PURE__ */ e(n, {
		...o,
		className: a,
		style: { ...i },
		children: r
	});
};
//#endregion
export { r as default };
