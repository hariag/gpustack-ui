import { PageSize as e } from "./config.es.js";
//#region src/lib/components/logs-viewer/logs-paging.ts
var t = (e, t) => e === null ? "legacy" : t ? "follow" : "paged", n = (e, t, n, r) => e === "legacy" ? "slice" : t === n && r ? "follow" : "fetch", r = (t, n = e) => Math.max(1, Math.ceil(t / n)), i = (t, n = e) => ({
	offset: (t - 1) * n,
	limit: n
}), a = (e, t) => Math.min(Math.max(Math.trunc(e) || 1, 1), Math.max(t, 1)), o = (e, t) => {
	let n = Number(e.trim());
	return !e.trim() || !Number.isInteger(n) || n < 1 || n > t ? null : n;
}, s = class {
	buffer = [];
	maxPages;
	pageSize;
	constructor(t, n = e) {
		this.maxPages = t, this.pageSize = n;
	}
	push(e) {
		for (let t of e) this.buffer.push(t);
		this.trim();
	}
	replace(e) {
		this.buffer = e.slice(), this.trim();
	}
	reset() {
		this.buffer = [];
	}
	trim() {
		let e = this.maxPages * this.pageSize;
		if (this.buffer.length <= e) return;
		let t = this.buffer.length - e;
		this.buffer.splice(0, Math.ceil(t / this.pageSize) * this.pageSize);
	}
	lastLines(e) {
		return e >= this.buffer.length ? this.buffer : this.buffer.slice(-e);
	}
	get lines() {
		return this.buffer;
	}
};
//#endregion
export { s as TailBuffer, a as clampPage, n as navigationFor, r as pageCount, i as pageRange, o as parsePageInput, t as sessionMode };
