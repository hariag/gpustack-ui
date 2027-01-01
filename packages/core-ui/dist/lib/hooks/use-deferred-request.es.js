import { useRequest as e } from "ahooks";
//#region src/lib/hooks/use-deferred-request.ts
function t(t, n = 100) {
	return e(async (...e) => (await new Promise((e) => {
		setTimeout(e, n);
	}), await t(...e)), { manual: !0 });
}
//#endregion
export { t as default };
