import { createContext as e, useContext as t } from "react";
//#region src/lib/components/column-wrapper/use-column-wrapper-context.ts
var n = e({}), r = () => {
	let e = t(n);
	if (!e) throw Error("useColumnWrapperContext must be used within a WrapperProvider");
	return e;
};
//#endregion
export { n as WrapperContext, r as useColumnWrapperContext };
