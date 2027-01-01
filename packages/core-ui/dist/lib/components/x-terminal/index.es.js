/* empty css                                                                                    */
import e from "lodash";
import t, { forwardRef as n, useEffect as r, useImperativeHandle as i } from "react";
import { jsx as a } from "react/jsx-runtime";
import o from "query-string";
import { createStyles as s } from "antd-style";
import { FitAddon as c } from "@xterm/addon-fit";
import "@xterm/xterm";
//#region src/lib/components/x-terminal/index.tsx
var l = s(({ token: e, css: t }) => ({
	wrap: t`
    position: relative;
    text-align: left;
    .xterm {
      height: 100%;
      .xterm-viewport {
        overflow-y: auto;
      }
    }
  `,
	terminal: t`
    height: 100%;
    padding: 5px;
    overflow: hidden;
    overflow: hidden;
    background-color: var(--color-logs-bg);
    border-radius: 0 0 8px 8px;
  `
})), u = [
	"bash",
	"sh",
	"powershell",
	"pwsh",
	"cmd",
	"bash"
], d = "--- press Y to reconnect! ---", f = n((n, s) => {
	let { height: f, url: p, theme: m } = n, { styles: h } = l(), g = t.useRef(null), _ = t.useRef(null), v = t.useRef(null), y = t.useRef(""), b = t.useRef(0), x = t.useRef(null), S = t.useRef(5), C = t.useRef(5), w = t.useRef(!0), T = t.useRef(!1), E = t.useRef(null), D = t.useRef(!1), O = t.useRef(0), [k, A] = t.useState(0), j = new c(), M = (e) => {
		b.current >= u.length - 1 || (e ? b.current = 0 : b.current += 1, y.current = `${p}&${o.stringify({ shell: u[b.current] })}`);
	}, N = () => (x.current && x.current.readyState) === 1, P = () => {
		let { cols: e, rows: t } = v.current || {};
		N() && x.current?.send(`#{"width":${e},"height":${t}}#`);
	}, F = () => {
		j.fit(), P();
	}, I = e.throttle(() => F(), 100), L = () => {
		window.removeEventListener("resize", I);
	}, R = () => {
		L(), x.current?.close?.();
	}, z = (e) => `${e}\x1B[1;3;31m\x1B[0m`, B = (e) => `\x1b[31m${e}\x1b[m`, V = () => {
		v.current?.clear?.(), T.current = !1, D.current = !1;
	}, H = (e) => {
		w.current === !0 && (w.current = !1, P());
		let t = { Data: e.data };
		O.current = x.current?.readyState || 0, v.current?.element && v.current.focus();
		let n = t.Data;
		v.current?.write?.(z(n));
	}, U = (t) => {
		A(e.get(t, "code")), O.current = x.current?.readyState || 0, [
			1011,
			1006,
			1e3
		].includes(k) ? (D.current = !0, w.current && v.current?.reset?.(), T.current || (v.current?.write?.(z(`(${k})${t.reason}\r\n`)), v.current?.write?.(B(`\r${d}`))), w.current = !0) : t.reason && v.current?.write?.(z(`(${k})${t.reason}\r\n`)), T.current = !1;
	}, W = (e) => {
		let { message: t } = e;
		t || (t = "disconnected!", D.current = !0, w.current = !0, T.current = !1), O.current = x.current.readyState, v.current?.write?.(B(`\r${t}`));
	}, G = () => {
		n.url && (v.current?.write?.(""), A(0), x.current = new WebSocket(y.current), x.current.onopen = V, x.current.onmessage = H, x.current.onclose = U, x.current.onerror = W);
	}, K = () => {
		if (!x.current) {
			G();
			return;
		}
		x.current?.close?.(), G();
	}, q = e.debounce(() => {
		w.current = !0, T.current = !0, M(!0), K();
	}, 100);
	return r(() => (p ? (S.current = C.current, clearTimeout(E.current), v.current?.reset?.(), q()) : (v.current?.reset?.(), x.current?.close?.(), x.current = null), () => {
		R(), L();
	}), [p]), i(s, () => ({ fit: () => {
		j.fit();
	} })), /* @__PURE__ */ a("div", {
		ref: _,
		className: h.wrap,
		style: { height: f },
		children: /* @__PURE__ */ a("div", {
			ref: g,
			className: h.terminal,
			style: { height: "100%" }
		})
	});
});
//#endregion
export { f as default };
