//#region src/lib/utils/pptx-reader.ts
var e = (e) => new Promise((t, n) => {
	let r = new FileReader();
	r.onload = async function(e) {
		try {
			let { default: n } = await import("jszip"), r = e.target.result;
			n.loadAsync(r).then(function(e) {
				let n = Object.keys(e.files).filter(function(e) {
					return e.startsWith("ppt/slides/slide") && e.endsWith(".xml");
				}), r = "", i = n.map((t) => e.file(t).async("string").then(function(e) {
					let t = new DOMParser().parseFromString(e, "application/xml").getElementsByTagName("a:t");
					for (let e = 0; e < t.length; e++) r += (t[e]?.textContent || "") + "\n";
				}));
				Promise.all(i).then(() => {
					t(r);
				});
			});
		} catch (e) {
			n(e);
		}
	}, r.onerror = (e) => n(e), r.readAsArrayBuffer(e);
});
//#endregion
export { e as default };
