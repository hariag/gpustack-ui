import e from "react";
//#region src/lib/components/label-selector/context.ts
var t = e.createContext({}), n = () => {
	let n = e.useContext(t);
	if (!n) throw Error("useLabelSelectorContext must be used within a LabelSelectorProvider");
	return n;
};
//#endregion
export { t as LabelSelectorContext, n as useLabelSelectorContext };
