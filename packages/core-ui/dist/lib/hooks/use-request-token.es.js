import { useEffect as e, useRef as t } from "react";
import n from "axios";
//#region src/lib/hooks/use-request-token.ts
function r() {
	let { source: e } = n.CancelToken;
	return e;
}
function i() {
	let { source: r } = n.CancelToken, i = t(null), a = () => {
		i.current && i.current.cancel();
	};
	return e(() => () => {
		i.current && i.current.cancel();
	}, []), {
		updateCancelToken: () => {
			a(), i.current = r();
		},
		cancelRequest: a,
		getCanceltToken: () => i.current.token,
		source: r
	};
}
function a() {
	let n = t(null), r = () => {
		n.current && n.current.abort();
	};
	return e(() => () => {
		r();
	}, []), {
		getController: () => (n.current ||= new AbortController(), n.current),
		updateController: () => {
			r(), n.current = new AbortController();
		},
		abortController: r,
		controller: n
	};
}
//#endregion
export { r as default, a as useAbortController, i as useCancelToken };
