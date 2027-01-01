//#region src/lib/utils/watch-request.ts
window.__TOKENFLASH_WATCH_REQUEST_CLEAR__ = {
	watchIDValue: 0,
	requestList: []
};
var e = () => (window.__TOKENFLASH_WATCH_REQUEST_CLEAR__.watchIDValue = window.__TOKENFLASH_WATCH_REQUEST_CLEAR__.watchIDValue + 1, window.__TOKENFLASH_WATCH_REQUEST_CLEAR__.watchIDValue), t = (e) => {
	window.__TOKENFLASH_WATCH_REQUEST_CLEAR__.requestList.push(e);
}, n = (e) => {
	let t = window.__TOKENFLASH_WATCH_REQUEST_CLEAR__.requestList, n = t.slice(0, e);
	t.splice(0, n.length), n.forEach((e) => e?.cancel?.());
}, r = (e) => {
	let t = window.__TOKENFLASH_WATCH_REQUEST_CLEAR__.requestList, n = t.findIndex((t) => t.id === e);
	n > -1 && t.splice(n, 1);
};
//#endregion
export { n as cancelWatchRequest, r as clearWatchRequestId, e as updateWatchIDValue, t as updateWatchRequest };
