import { breakpoints as e } from "../config/index.es.js";
import { useState as t } from "react";
import { useThrottleFn as n } from "ahooks";
//#region src/lib/hooks/use-responsive.ts
var r = [
	"xxxl",
	"xxl",
	"xl",
	"lg",
	"md",
	"sm",
	"xs"
], i = 2560, a = {
	xs: 24,
	md: 12,
	lg: 8,
	xxxl: 6
}, o = (t, n, o) => {
	if (n === void 0 && t >= i) return 4;
	let s = n ?? a;
	for (let n of r) {
		let r = s[n];
		if (t >= e[n] && r !== void 0) return r;
	}
	return o;
}, s = ({ defaultSpan: e = 8, span: r }) => {
	let [i, a] = t(), s = i === void 0 ? e : o(i, r, e), { run: c } = n((e) => a(e.width), { wait: 100 });
	return {
		span: s,
		handleResize: c
	};
};
//#endregion
export { s as default };
