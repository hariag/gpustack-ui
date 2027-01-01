import e from "../../hooks/useCoreUIContext.es.js";
import { Fragment as t, jsx as n } from "react/jsx-runtime";
//#region src/lib/components/access/index.tsx
var r = ({ accessible: r, fallback: i, children: a }) => {
	let { access: o } = e(), s = o?.Access;
	return s ? /* @__PURE__ */ n(s, {
		accessible: r,
		fallback: i,
		children: a
	}) : r ? /* @__PURE__ */ n(t, { children: a }) : /* @__PURE__ */ n(t, { children: i ?? null });
};
//#endregion
export { r as default };
