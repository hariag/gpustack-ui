import { __exportAll as e, __require as t } from "../../_virtual/_rolldown/runtime.es.js";
import { escapeHtml as n } from "./escape-html.es.js";
import { NS_STORE_NAME as r, STORAGE_PREFIX as i, nsKey as a, nsLocal as o, nsLocalJSONStorage as s, nsSession as c } from "./storage-namespace.es.js";
import { downloadFile as l } from "./download-stream.es.js";
import u, { exportJsonToExcel as d } from "./excel-reader.es.js";
import { createFormData as f, errorHandler as p, fetchChunkedData as m, fetchChunkedDataPostFormData as h, readLargeStreamData as g, readStreamData as _ } from "./fetch-chunk-data.es.js";
import { convertFileToBase64 as v, loadAudioData as y, readAudioFile as b } from "./load-audio-file.es.js";
import { pcmToWav as x } from "./pcm-to-wav.es.js";
import S from "./pptx-reader.es.js";
import C from "./read-html.es.js";
import w from "./word-reader.es.js";
import T from "lodash";
import E from "tinycolor2";
//#region src/lib/utils/index.ts
var D = /* @__PURE__ */ e({
	NS_STORE_NAME: () => r,
	STORAGE_PREFIX: () => i,
	base64ToFile: () => W,
	convertFileSize: () => j,
	convertFileSizeByUnit: () => M,
	convertFileToBase64: () => v,
	cosineSimilarity: () => z,
	createFormData: () => f,
	downloadFile: () => l,
	errorHandler: () => p,
	escapeHtml: () => n,
	exportJsonToExcel: () => d,
	fetchChunkedData: () => m,
	fetchChunkedDataPostFormData: () => h,
	formatLargeNumber: () => I,
	formatNumber: () => F,
	formatTime: () => P,
	genColors: () => K,
	generateRandomNumber: () => H,
	handleBatchRequest: () => A,
	isHTMLDocumentString: () => V,
	isNotEmptyValue: () => O,
	isNotEmptyValueAllowNull: () => k,
	isOnline: () => G,
	loadAudioData: () => y,
	loadLanguageConfig: () => L,
	nsKey: () => a,
	nsLocal: () => o,
	nsLocalJSONStorage: () => s,
	nsSession: () => c,
	parseParamsString: () => q,
	pcmToWav: () => x,
	platformCall: () => N,
	readAudioFile: () => b,
	readBlob: () => R,
	readExcelContent: () => u,
	readHtmlContent: () => C,
	readLargeStreamData: () => g,
	readPptxContent: () => S,
	readStreamData: () => _,
	readWordContent: () => w
}), O = (e) => Array.isArray(e) ? e.length > 0 : !!e || e === 0 || e === !1, k = (e) => Array.isArray(e) ? e.length > 0 : !!e || e === 0 || e === !1 || e === null, A = async (e, t) => Promise.allSettled(e.map((e) => t(e))), j = (e, t = 1, n = !1) => {
	if (!e) return n ? "" : 0;
	let r = 1024, i = [
		"B",
		"KiB",
		"MiB",
		"GiB",
		"TiB"
	], a = [
		0,
		1,
		1,
		2,
		2
	], o = e, s = 0;
	for (; o >= r && s < i.length - 1;) o /= r, s++;
	return `${T.round(o, a[s])} ${i[s]}`;
}, M = (e) => {
	let { sizeInBytes: t, allowEmpty: n = !1, defaultUnit: r = "B" } = e;
	if (!t) return n ? "" : 0;
	let i = 1024, a = [
		"B",
		"KiB",
		"MiB",
		"GiB",
		"TiB"
	], o = [
		0,
		1,
		1,
		2,
		2
	], s = t, c = a.indexOf(r);
	for (; s >= i && c < a.length - 1;) s /= i, c++;
	return `${T.round(s, o[c])} ${a[c]}`;
}, N = () => {
	let e = navigator.userAgent;
	return {
		isMac: e.indexOf("Mac") !== -1,
		isWin: e.indexOf("Win") !== -1
	};
}, P = (e) => {
	if (isNaN(e) || !e || e === Infinity) return "00:00";
	let t = Math.floor(e / 3600), n = Math.floor(e % 3600 / 60), r = Math.floor(e % 60), i = [
		t.toString().padStart(2, "0"),
		n.toString().padStart(2, "0"),
		r.toString().padStart(2, "0")
	];
	return t > 0 ? `${i[0]}:${i[1]}:${i[2]}` : `${i[1]}:${i[2]}`;
}, F = (e) => e ? e >= 1e6 ? (e / 1e6).toFixed(2) + "M" : e >= 1e3 ? (e / 1e3).toFixed(2) + "k" : e.toString() : "0", I = (e) => typeof e != "number" || isNaN(e) ? e : e >= 1e9 ? (e / 1e9).toFixed(1).replace(/\.0$/, "") + "B" : e >= 1e6 ? (e / 1e6).toFixed(1).replace(/\.0$/, "") + "M" : e >= 1e3 ? (e / 1e3).toFixed(1).replace(/\.0$/, "") + "K" : e;
function L(e) {
	let n = t.context(`./${e}`, !1, /\.ts$/), r = {};
	return n.keys().forEach((e) => {
		let t = n(e).default, i = e.replace(/(\.\/|\.ts)/g, "");
		r[i] = t;
	}), r;
}
function R(e) {
	return new Promise((t) => {
		let n = new FileReader();
		n.onload = function(e) {
			t(e.target.result);
		}, n.readAsText(e, "utf-8");
	});
}
var z = (e, t) => {
	if (e.length !== t.length) throw Error("both vectors must have the same length");
	let n = e.reduce((e, n, r) => e + n * (t?.[r] || 0), 0), r = Math.sqrt(e.reduce((e, t) => e + t * t, 0)), i = Math.sqrt(t.reduce((e, t) => e + t * t, 0));
	if (r === 0 || i === 0) throw Error("both vectors must have a length greater than 0");
	return n / (r * i);
}, B = /^<html>(.|\n|\r)*<\/html>$/i, V = (e) => B.test(e?.trim()), H = () => Math.floor(Math.random() * 4294967296);
function U(e, t = "", n = 512) {
	try {
		let r = e.replace(/^data:image\/[^;]+;base64,/, ""), i = atob(r), a = [];
		for (let e = 0; e < i.length; e += n) {
			let t = i.slice(e, e + n), r = Array(t.length);
			for (let e = 0; e < t.length; e++) r[e] = t.charCodeAt(e);
			let o = new Uint8Array(r);
			a.push(o);
		}
		return new Blob(a, { type: t });
	} catch {
		return null;
	}
}
var W = (e, t) => {
	try {
		if (!e) return null;
		console.log("base64String:", e);
		let n = e.match(/data:(.*?);base64,/);
		if (!n) throw Error("Invalid base64 string");
		let r = n[1], i = U(e, r);
		if (!i) throw Error("Failed to convert base64 to blob");
		return new File([i], t || r, { type: r });
	} catch {
		return null;
	}
}, G = () => window.navigator.onLine, K = ({ color: e, alpha1: t, alpha2: n }) => {
	let r = E(e), i = t || r.getAlpha(), a = n || r.getAlpha();
	return [r.setAlpha(i).toRgbString(), r.setAlpha(a).toRgbString()];
}, q = (e) => {
	if (!e || !e.trim()) return [];
	let t = e.replace(/\n/g, " ").replace(/\s\\\s/g, " ").replace(/\s+/g, " ").trim(), n = [], r = [], i = "", a = !1, o = "", s = 0;
	for (let e = 0; e < t.length; e++) {
		let n = t[e];
		(n === "\"" || n === "'") && (e === 0 || t[e - 1] !== "\\") ? a ? n === o ? (a = !1, o = "", i += n) : i += n : (a = !0, o = n, i += n) : n === "{" && !a ? (s++, i += n) : n === "}" && !a ? (s--, i += n) : n === " " && !a && s === 0 ? i &&= (r.push(i), "") : i += n;
	}
	i && r.push(i);
	for (let e = 0; e < r.length; e++) {
		let t = r[e];
		if (t?.includes("=")) n.push(t);
		else if (t?.startsWith("-")) {
			let i = r[e + 1];
			i && !i.startsWith("-") && !i.includes("=") ? (i.startsWith("\"") || i.startsWith("'") ? n.push(`${t} ${i}`) : n.push(`${t}=${i}`), e++) : n.push(t);
		}
	}
	return n;
};
//#endregion
export { W as base64ToFile, j as convertFileSize, M as convertFileSizeByUnit, z as cosineSimilarity, I as formatLargeNumber, F as formatNumber, P as formatTime, K as genColors, H as generateRandomNumber, A as handleBatchRequest, V as isHTMLDocumentString, O as isNotEmptyValue, k as isNotEmptyValueAllowNull, G as isOnline, L as loadLanguageConfig, q as parseParamsString, N as platformCall, R as readBlob, D as utils_exports };
