//#region src/lib/components/scroll-spy-tabs/use-finish-failed.ts
var e = (e) => {
	let { requiredFields: t, onTargetChange: n, updateActiveKey: r } = e;
	return { handleOnFinishFailed: (e) => {
		let { errorFields: i } = e;
		if (console.log("Finish failed:", e), i && i.length > 0) {
			let e = [], a = i.map((e) => e.name[0]);
			Object.entries(t).forEach(([t, { fields: n, sort: r }]) => {
				n.some((e) => a.includes(e)) && e.push({
					sort: r,
					key: t
				});
			}), e.length > 0 && (r(e.sort((e, t) => e.sort - t.sort).map((e) => e.key)), n(e[0].key));
		}
	} };
};
//#endregion
export { e as default };
