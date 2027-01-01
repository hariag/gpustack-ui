import e from "../../hooks/useCoreUIContext.es.js";
import "react";
import { jsx as t } from "react/jsx-runtime";
import { Tag as n } from "antd";
import { createStyles as r } from "antd-style";
import i from "classnames";
//#region src/lib/components/tags-wrapper/theme-tag.tsx
var a = r(({ css: e }) => ({ themeTag: e`
      display: flex;
      align-items: center;
      justify-content: center;
      width: fit-content;
      padding: 2px 6px;
      border-radius: 4px;
      font-size: 12px;
      height: 22px;
      line-height: 20px;
      opacity: 0.7;
      margin: 0;
      &.tag-ghost {
        background-color: transparent !important;
      }
    ` })), o = ({ opacity: r, style: o, children: s, ghost: c, className: l, ...u }) => {
	let { config: d } = e(), { isDarkTheme: f } = d, { styles: p } = a();
	return /* @__PURE__ */ t(n, {
		variant: "outlined",
		style: {
			...o,
			opacity: f ? 1 : r
		},
		...u,
		className: i(p.themeTag, l, { "tag-ghost": c }),
		children: s
	});
};
o.displayName = "ThemeTag";
//#endregion
export { o as default };
