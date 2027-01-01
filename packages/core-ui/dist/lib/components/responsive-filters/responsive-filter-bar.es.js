import { FilterBar as e } from "../page-tools/index.es.js";
import { jsx as t } from "react/jsx-runtime";
import { createStyles as n } from "antd-style";
import r from "classnames";
//#region src/lib/components/responsive-filters/responsive-filter-bar.tsx
var i = n(({ css: e, token: t }) => ({
	root: e`
    gap: ${t.margin}px;
    flex-wrap: wrap;
  `,
	left: e`
    flex: 1;
    min-width: min(100%, 180px);
  `,
	right: e`
    flex-shrink: 0;
    max-width: 100%;
  `
})), a = ({ classNames: n, ...a }) => {
	let { styles: o } = i();
	return /* @__PURE__ */ t(e, {
		...a,
		classNames: {
			root: r(o.root, n?.root),
			left: r(o.left, n?.left),
			right: r(o.right, n?.right)
		}
	});
};
//#endregion
export { a as default };
