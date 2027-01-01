import { createContext as e, useContext as t } from "react";
//#region src/lib/components/infinite-scroller/use-scroller-context.ts
var n = e({}), r = () => {
	let e = t(n);
	if (!e) throw Error("useScrollerContext must be used within a ScrollerProvider");
	return e;
};
//#endregion
export { n as ScrollerContext, r as useScrollerContext };
