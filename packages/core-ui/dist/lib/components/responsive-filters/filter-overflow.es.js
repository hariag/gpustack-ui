//#region src/lib/components/responsive-filters/filter-overflow.ts
var e = ({ widths: e, availableWidth: t, reservedWidth: n, gap: r, visibleCount: i }) => {
	let a = n, o = 0;
	for (let n of e) {
		if (a += n + r, a + (o >= i ? r : 0) > t) break;
		o += 1;
	}
	return o;
};
//#endregion
export { e as getVisibleFilterCount };
