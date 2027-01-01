import { useEffect as e } from "react";
import { useMemoizedFn as t } from "ahooks";
//#region src/lib/hooks/use-page-visibility.ts
function n(n) {
	let { enabled: r = !0 } = n, i = t(() => n.onHidden?.()), a = t(() => n.onVisible?.());
	e(() => {
		if (!r) return;
		let e = () => {
			document.visibilityState === "hidden" ? i() : a();
		};
		return document.addEventListener("visibilitychange", e), () => {
			document.removeEventListener("visibilitychange", e);
		};
	}, [r]);
}
//#endregion
export { n as default };
