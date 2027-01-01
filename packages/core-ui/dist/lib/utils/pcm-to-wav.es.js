//#region src/lib/utils/pcm-to-wav.ts
function e(e, t, n) {
	for (let r = 0; r < n.length; r++) e.setUint8(t + r, n.charCodeAt(r));
}
function t(t, n = 24e3, r = 1, i = 16) {
	let a = new Uint8Array(t), o = a.length, s = new ArrayBuffer(44 + o), c = new DataView(s);
	return e(c, 0, "RIFF"), c.setUint32(4, 36 + o, !0), e(c, 8, "WAVE"), e(c, 12, "fmt "), c.setUint32(16, 16, !0), c.setUint16(20, 1, !0), c.setUint16(22, r, !0), c.setUint32(24, n, !0), c.setUint32(28, n * r * (i / 8), !0), c.setUint16(32, i / 8 * r, !0), c.setUint16(34, i, !0), e(c, 36, "data"), c.setUint32(40, o, !0), new Uint8Array(s).set(a, 44), new Blob([s], { type: "audio/wav" });
}
//#endregion
export { t as pcmToWav };
