import { useEffect as e, useState as t } from "react";
//#region src/lib/components/logs-viewer/use-size.ts
var n = (n) => {
	let [r, i] = t({
		width: 0,
		height: 0
	});
	return e(() => {
		let e = n.current;
		if (!e) return;
		let t = () => {
			let t = e.getBoundingClientRect();
			i((e) => e.width === t.width && e.height === t.height ? e : {
				width: t.width,
				height: t.height
			});
		}, r = new ResizeObserver(() => {
			t();
		});
		return r.observe(e), t(), () => {
			r.disconnect();
		};
	}, [n.current]), r;
};
//#endregion
export { n as default };
