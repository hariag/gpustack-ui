import e from "../../hooks/useCoreUIContext.es.js";
import { useRef as t } from "react";
import { jsx as n } from "react/jsx-runtime";
import { createFromIconfontCN as r } from "@ant-design/icons";
//#region src/lib/components/icon-font/index.tsx
var i = (i) => {
	let { config: a } = e(), { iconUrl: o } = a, { type: s, rotate: c, ...l } = i, u = t(r({ scriptUrl: o || "" })).current;
	return /* @__PURE__ */ n(u, {
		type: s,
		rotate: c || 0,
		...l
	});
};
//#endregion
export { i as default };
