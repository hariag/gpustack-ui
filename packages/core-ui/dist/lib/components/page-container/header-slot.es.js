import { createContext as e, useContext as t, useEffect as n, useLayoutEffect as r } from "react";
import { createPortal as i } from "react-dom";
//#region src/lib/components/page-container/header-slot.tsx
var a = e(null), o = ({ children: e }) => {
	let r = t(a);
	return n(() => r?.registerSlot("left"), [r]), r?.leftEl ? i(e, r.leftEl) : null;
}, s = ({ children: e }) => {
	let r = t(a);
	return n(() => r?.registerSlot("right"), [r]), r?.rightEl ? i(e, r.rightEl) : null;
}, c = (e) => {
	let n = t(a);
	r(() => {
		if (n) return n.setContentStyle(e);
	}, [JSON.stringify(e ?? null), n?.setContentStyle]);
};
//#endregion
export { o as HeaderLeft, s as HeaderRight, a as HeaderSlotContext, c as usePageContentStyle };
