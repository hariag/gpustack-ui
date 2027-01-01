//#region src/lib/utils/word-reader.ts
function e(e) {
	return new Promise((t, n) => {
		let r = new FileReader();
		r.onload = async function(e) {
			try {
				let { default: r } = await import("mammoth"), i = e.target.result;
				r.extractRawText({ arrayBuffer: i }).then((e) => {
					t(e.value);
				}).catch((e) => n(e));
			} catch (e) {
				n(e);
			}
		}, r.onerror = (e) => n(e), r.readAsArrayBuffer(e);
	});
}
//#endregion
export { e as default };
