//#region src/lib/hooks/chunk-request-error.ts
var e = class e extends Error {
	status;
	code;
	isNetworkError;
	constructor(e, t, n) {
		super(e), this.name = "ChunkRequestError", this.status = t, this.code = n, this.isNetworkError = t === void 0;
	}
	static async fromResponse(t) {
		let n = `Request failed (HTTP ${t.status})`, r = t.headers.get("content-type")?.split(";")[0]?.trim().toLowerCase();
		if (r?.includes("json")) {
			let r = await t.json().catch(() => null), i = r?.details?.code ?? r?.code;
			return new e(typeof r?.message == "string" && r.message.trim() ? r.message : n, t.status, typeof i == "string" ? i : void 0);
		}
		if (r === "text/plain") {
			let n = (await t.text().catch(() => "")).trim();
			if (n && n.length <= 512 && !/[<>\p{Cc}]/u.test(n)) return new e(n, t.status);
		}
		return new e(n, t.status);
	}
	static from(t) {
		return t instanceof e ? t : new e("Network request failed");
	}
};
//#endregion
export { e as ChunkRequestError };
