import e from "../../hooks/useIntl.es.js";
import "react";
import { jsx as t, jsxs as n } from "react/jsx-runtime";
import r from "styled-components";
//#region src/lib/components/tooltip-list/index.tsx
var i = r.ul`
  list-style: none;
  padding-left: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  li {
    display: flex;
    flex-direction: column;
    .title {
      font-weight: 600;
      color: var(--ant-color-text-light-solid);
    }
    .content {
      color: var(--color-white-tertiary);
      display: inline-flex;
    }
  }
`, a = (r) => {
	let a = e(), { list: o } = r;
	return /* @__PURE__ */ t(i, { children: o.map((e, r) => /* @__PURE__ */ n("li", { children: [/* @__PURE__ */ n("span", {
		className: "title",
		children: [e.title?.locale ? a.formatMessage({ id: e.title?.text || "" }) : e.title, ":"]
	}), /* @__PURE__ */ t("span", {
		className: "content",
		children: a.formatMessage({ id: e.tips })
	})] }, r)) });
};
//#endregion
export { a as default };
