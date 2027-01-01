//#region src/lib/utils/read-html.ts
function e(e) {
	return new Promise((t, n) => {
		let r = new FileReader();
		r.onload = function(e) {
			let n = e.target.result;
			t((new DOMParser().parseFromString(n, "text/html").body.textContent || "").replace(/[\t\n]/g, "").trim());
		}, r.onerror = (e) => n(e), r.readAsText(e);
	});
}
//#endregion
export { e as default };
