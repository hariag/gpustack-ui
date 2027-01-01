import e from "./useCoreUIContext.es.js";
//#region src/lib/hooks/useAccess.ts
var t = () => {
	let { access: t } = e();
	return t?.useAccess?.() ?? {};
};
//#endregion
export { t as default };
