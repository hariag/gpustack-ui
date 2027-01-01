import { useRef as e, useState as t } from "react";
//#region src/lib/hooks/use-add-image.tsx
var n = (n) => {
	let { handleUpdateImgList: r, updateUidCount: i } = n, [a, o] = t(!1), [s, c] = t(!1), [l, u] = t(!1), d = e(null), f = (e) => {
		u(e);
	}, p = () => {
		o(!0), setTimeout(() => {
			d.current?.focus?.();
		}, 100);
	}, m = async (e) => {
		let t = e.target.value?.trim();
		t ? (r([{
			uid: i(),
			dataUrl: t
		}]), c(!1), o(!1)) : c(!0), t || requestAnimationFrame(() => {
			setTimeout(() => {
				c(!1);
			}, 3e3);
		});
	}, h = (e) => {
		e?.stopPropagation(), o(!1), c(!1);
	};
	return {
		isFromUrl: a,
		dropDownOpen: l,
		openImgTips: s,
		inputImgRef: d,
		handleAddImgFromUrl: p,
		handleInputImageUrl: m,
		handleClose: h,
		handleOnEscape: (e) => {
			e.key === "Escape" && h();
		},
		handleOnOpenChange: f
	};
};
//#endregion
export { n as default };
