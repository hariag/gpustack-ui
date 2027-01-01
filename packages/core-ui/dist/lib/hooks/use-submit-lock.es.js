import { useRef as e, useState as t } from "react";
import { useMemoizedFn as n } from "ahooks";
//#region src/lib/hooks/use-submit-lock.ts
function r() {
	let [r, i] = t(!1), a = e(!1), o = n(() => {
		i(!1), a.current = !1;
	});
	return {
		loading: r,
		guard: n((e) => {
			a.current || (a.current = !0, e());
		}),
		run: n(async (e) => {
			i(!0);
			try {
				await e();
			} finally {
				o();
			}
		}),
		release: o
	};
}
//#endregion
export { r as default };
