//#region src/lib/hooks/use-actions.ts
function e(e, t) {
	return e.filter((e) => e.visible ? e.visible(t) : !0).map((e) => ({
		...e,
		disabled: e.disabled?.(t)
	}));
}
//#endregion
export { e as default };
