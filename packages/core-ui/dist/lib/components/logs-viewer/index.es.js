import { ChunkRequestError as e } from "../../hooks/chunk-request-error.es.js";
import t from "../../hooks/useCoreUIContext.es.js";
import n from "../../hooks/use-chunk-fetch.es.js";
import { ansiToSpans as r } from "./ansi.es.js";
import { MeasureInterval as i, TotalLinesHeader as a } from "./config.es.js";
import o from "./logs-list.es.js";
import { TailBuffer as ee, clampPage as te, navigationFor as ne, pageCount as re, pageRange as ie, sessionMode as ae } from "./logs-paging.es.js";
import oe from "./logs-pagination.es.js";
/* empty css                */
import se from "./use-logs-pagination.es.js";
import ce from "lodash";
import { forwardRef as s, useCallback as c, useEffect as le, useImperativeHandle as ue, useLayoutEffect as de, useMemo as fe, useReducer as pe, useRef as l, useState as u } from "react";
import { jsx as d, jsxs as me } from "react/jsx-runtime";
import { Spin as he } from "antd";
import { useMemoizedFn as f } from "ahooks";
import ge from "query-string";
import _e from "classnames";
//#region src/lib/components/logs-viewer/index.tsx
var ve = s((s, ve) => {
	let { diffHeight: ye, url: be, tail: p, enableScorllLoad: xe = !0, isDownloading: m, watchable: Se, resetKey: h, reloadKey: Ce, params: g } = s, { config: we } = t(), { pageSize: _, page: v, setPage: Te, setTotalPage: Ee, totalPage: De } = se(), { setChunkFetch: Oe } = n(), y = l(null), b = l([]), ke = l(new ee(2, _)), x = l([]), S = l(null), C = l(p), [w, T] = u(!1), [Ae, je] = u(!1), [E, D] = u([]), O = l(null), k = l(!1), A = l(v), j = l(De), M = l(!1), [Me, N] = u([]), [P, Ne] = u(null), F = l({
		pos: "bottom",
		page: 1
	}), Pe = l(0), Fe = l(0), I = l({}), L = l(!1), R = l("legacy"), z = l(null), Ie = l(0), B = l(null), V = l(0), H = l(0), U = l(0), W = l(0), [Le, G] = pe((e) => e + 1, 0), K = l(null), Re = l(h), q = l(!1), [ze, Be] = u(!1), J = (e) => {
		q.current = e, Be(e);
	}, Y = g?.follow !== !1, X = () => {
		M.current = !1, L.current = !1, O.current?.scroller && (O.current.scroller.style["pointer-events"] = "auto");
	}, Ve = () => {
		V.current++, y.current?.current?.abort?.(), z.current?.abort(), Q.cancel(), X(), B.current &&= (clearTimeout(B.current), null);
	};
	ue(ve, () => ({ abort() {
		Ve(), J(!0), K.current = null, G(), T(!1);
	} }));
	let Z = () => {
		q.current || (Te(A.current), Ee(j.current));
	}, He = f((e, t) => {
		T(!1), t === "page" && G(), s.onRequestError?.(e, { phase: t });
	}), Ue = f((e) => {
		W.current !== e || V.current !== e || (W.current = 0, s.onPageLoaded?.());
	}), We = f((e) => {
		e === V.current && (W.current === e && (W.current = 0, G(), R.current === "follow" && (R.current = "paged"), R.current === "legacy" && (k.current = !1, X(), T(!1))), Y && s.onStreamEnd?.());
	}), Ge = f(() => s.onStreamData?.()), Ke = (e) => {
		K.current = null, W.current = 0, b.current = [], x.current = [], X(), J(!1), A.current = j.current = 1, Z(), N([]), T(!1), Ne({
			generation: e,
			emptySnapshot: !0
		});
	}, qe = (e) => e.map((e) => ({
		content: e,
		spans: r(e, I.current),
		uid: ++Fe.current
	})), Q = fe(() => ce.debounce(() => {
		T(!1), X();
	}, 1e3), []), Je = c(() => {
		A.current < 1 && (A.current = 1);
		let e = (A.current - 1) * _, t = A.current * _, n = b.current.slice(e, t);
		Te(A.current), N(n);
	}, [_]), Ye = async (t) => {
		z.current?.abort?.();
		let n = new AbortController();
		z.current = n;
		let r = ge.stringify({
			...ce.omit(g || {}, ["watch", "follow"]),
			follow: !1,
			tail: 0,
			...t
		});
		try {
			let t = await fetch(`${we.apiBaseUrl}${be}?${r}`, {
				method: "GET",
				body: null,
				headers: { "Content-Type": "application/octet-stream" },
				signal: n.signal
			});
			if (n.signal.aborted) return null;
			if (!t.ok) throw await e.fromResponse(t);
			let i = t.headers.get(a)?.trim();
			if (!i || !/^\d+$/.test(i)) return n.abort(), {
				text: "",
				totalLines: null
			};
			let o = await t.text();
			return n.signal.aborted ? null : {
				text: o,
				totalLines: Number(i)
			};
		} catch (e) {
			if (n.signal.aborted) return null;
			throw e;
		}
	}, Xe = (e) => {
		M.current && (T(!0), O.current?.scroller && (O.current.scroller.style["pointer-events"] = "none")), S.current.postMessage({
			generation: V.current,
			inputStr: e,
			page: A.current,
			reset: L.current,
			isDownloading: m
		}), L.current = !1;
	}, Ze = (e = "stream") => {
		let t = ++V.current;
		R.current === "follow" && (H.current = t);
		let n = !1;
		e === "page" && (W.current = t), y.current?.current?.abort?.(), S.current?.postMessage({
			generation: t,
			inputStr: "",
			page: A.current,
			reset: !0,
			isDownloading: m
		}), y.current = Oe({
			url: be,
			params: {
				tail: C.current,
				...s.params
			},
			...Se ? { watch: g?.watch ?? !0 } : {},
			contentType: "text",
			handler: (e) => {
				t !== V.current || !e || (n = !0, Xe(e));
			},
			onRequestError: R.current === "follow" || s.onRequestError || s.onStreamData || s.onPageLoaded ? (e) => {
				if (t !== V.current) return;
				if (H.current = 0, !s.onRequestError) {
					U.current = t, W.current = 0, Xe(`${e.message}\n`);
					return;
				}
				let n = W.current === t;
				Ve(), n && (k.current = !1), He(e, n ? "page" : "stream");
			} : void 0,
			onStreamEnd: () => {
				t === V.current && (H.current = 0, n ? S.current.postMessage({
					generation: t,
					streamEnd: !0
				}) : Y ? We(t) : Ke(t));
			}
		});
	}, Qe = (e) => {
		j.current = re(e, _), R.current === "follow" && (A.current = j.current), Z();
	}, $e = f(() => {
		if (B.current = null, R.current !== "follow" || W.current === V.current) return;
		Ie.current = Date.now();
		let e = V.current;
		Ye({
			offset: 0,
			limit: 1
		}).then((t) => {
			e === V.current && typeof t?.totalLines == "number" && Qe(t.totalLines);
		}).catch(() => {});
	}), et = f(() => {
		if (B.current) return;
		let e = Ie.current + i - Date.now();
		B.current = setTimeout($e, Math.max(e, 0));
	}), tt = (e) => {
		let t = K.current;
		if (t) {
			let { target: e, pos: n, totalLines: r } = t;
			K.current = null, A.current = e, typeof r == "number" ? Qe(r) : Z(), q.current || (D([n, e]), F.current = {
				pos: n,
				page: e
			});
		}
		q.current || N(x.current), T(!1), Ue(e);
	}, nt = async (t, n, r) => {
		let i = r === "page" && H.current === V.current && U.current === V.current && A.current === j.current, a = ++V.current;
		r === "page" && (W.current = a), K.current = {
			target: t,
			pos: n
		}, q.current || T(!0);
		try {
			let e = await Ye(ie(t, _));
			if (!e || a !== V.current) return;
			let { text: r, totalLines: i } = e;
			if (!Y && !r && i === 0) {
				Ke(a);
				return;
			}
			K.current = {
				target: t,
				pos: n,
				totalLines: i
			}, S.current?.postMessage({
				generation: a,
				inputStr: r && !r.endsWith("\n") ? `${r}\n` : r,
				page: t,
				reset: !0,
				isDownloading: m
			}), r || (x.current = [], tt(a));
		} catch (n) {
			if (a !== V.current) return;
			if (K.current = null, i || s.onRequestError || r === "page" && n?.name === "AbortError") {
				He(e.from(n), r), i && V.current === a && rt("recovery");
				return;
			}
			let o = String(n?.message || n);
			A.current = t, J(!1), Z(), I.current = {}, x.current = qe([o]), N(x.current), T(!1);
		}
	}, rt = (e) => {
		if (e !== "stream") {
			let e = V.current;
			if (s.onFollowResume?.(), e !== V.current) return;
		}
		K.current = null, z.current?.abort?.(), T(!1), R.current = "follow", ke.current.reset(), C.current = Math.max(Number(p) || 0, _), F.current = {
			pos: "bottom",
			page: j.current
		}, Ze(e === "page" ? "page" : "stream");
	}, $ = f((e, t = "top") => {
		if (q.current) {
			G();
			return;
		}
		let n = te(e, j.current);
		switch (ne(R.current, n, j.current, Y)) {
			case "slice":
				A.current = n, Je(), D([t, n]), F.current = {
					pos: t,
					page: n
				}, s.onPageLoaded?.();
				return;
			case "follow":
				rt("page");
				return;
			default: y.current?.current?.abort?.(), R.current = "paged", nt(n, t, "page");
		}
	}), it = c(() => {
		$((K.current?.target ?? A.current) - 1, "bottom");
	}, [$]), at = c(() => {
		$((K.current?.target ?? A.current) + 1);
	}, [$]), ot = c(() => {
		$(j.current, "bottom");
	}, [$]), st = c(() => {
		$(1);
	}, [$]), ct = c((e) => {
		$(e, e >= j.current ? "bottom" : "top");
	}, [$]), lt = async () => {
		let t = ++V.current, n = Re.current !== h;
		if (Re.current = h, J(!n && h !== void 0 && Me.length > 0), !q.current && Me.length && N([]), T(!1), R.current = "paged", A.current = j.current = 1, Z(), K.current = null, Ie.current = Date.now(), b.current = [], x.current = [], I.current = {}, ke.current.reset(), F.current = {
			pos: "bottom",
			page: 1
		}, k.current = !1, Pe.current = 0, C.current = p, m && Y) {
			R.current = "download", C.current = -1, Ze();
			return;
		}
		let r = null;
		try {
			let e = await Ye({
				offset: 0,
				limit: 1
			});
			if (!e || t !== V.current) return;
			r = e.totalLines;
		} catch (n) {
			if (t !== V.current) return;
			let r = e.from(n);
			s.onRequestError ? He(r, "initial") : (J(!1), Z(), N(qe([r.message])));
			return;
		}
		if (R.current = ae(r, Y), r === null) {
			Ze();
			return;
		}
		j.current = re(r, _), A.current = j.current, Z(), R.current === "follow" ? rt("stream") : nt(j.current, "bottom", "initial");
	}, ut = f(async (e) => {
		if (q.current) return;
		let { isTop: t, isBottom: n } = e;
		je(t), n ? F.current = {
			pos: "bottom",
			page: v
		} : t ? F.current = {
			pos: "top",
			page: v
		} : F.current = {
			pos: "middle",
			page: v
		}, !(w || !xe) && R.current === "legacy" && (b.current.length > 0 && Pe.current < _ - 1 && !k.current || t && !k.current && (Q.cancel(), C.current = void 0, Ze("page"), k.current = !0, M.current = !0, L.current = !0));
	}), dt = fe(() => ce.throttle(() => {
		console.log("scrollPos===", E), E[0] === "top" && F.current.pos === "top" && O.current?.scrollToTop(), F.current.pos === "bottom" && O.current?.scrollToBottom();
	}, 150), [E]);
	le(() => {
		dt();
	}, [E, dt]), de(() => (S.current?.terminate?.(), S.current = new Worker(new URL(
		/* @vite-ignore */
		"" + new URL("../../../assets/parse-worker-BUKpMXQ6.js", import.meta.url).href,
		"" + import.meta.url
	), { type: "module" }), S.current.onmessage = (e) => {
		let { result: t, lines: n, append: r, reset: i, generation: a } = e.data;
		if (a !== V.current) return;
		if (e.data.streamEnd) {
			Ne({ generation: a });
			return;
		}
		i && (I.current = {});
		let o = Array.isArray(t) ? qe(t) : [];
		if (U.current !== a) {
			if (o.some(({ content: e, spans: t }) => t ? t.some(({ text: e }) => e.trim()) : e.trim())) {
				if (U.current = a, Ge(), a !== V.current) return;
			} else if (R.current === "follow" || q.current || W.current === a && R.current !== "paged") return;
		}
		if (q.current && (J(!1), Z()), Pe.current = n, R.current === "download") {
			N(o), F.current.pos === "bottom" && D(["bottom", A.current]), Q();
			return;
		}
		if (R.current === "paged") {
			i && (x.current = []), x.current = r ? x.current.concat(o) : o, tt(a);
			return;
		}
		if (R.current === "follow") {
			W.current === a && (W.current = 0, A.current = j.current, Z());
			let e = ke.current;
			i && e.reset(), r ? e.push(o) : e.replace(o), N([...e.lastLines(_)]), et(), F.current.pos === "bottom" && D(["bottom", A.current]), Q();
			return;
		}
		if ((i || W.current === a) && (b.current = []), r) {
			let e = b.current;
			for (let t of o) e.push(t);
		} else b.current = o;
		let ee = b.current;
		A.current < 1 && (A.current = 1);
		let te = j.current;
		j.current = Math.ceil(ee.length / _), console.log("onmessage===", M.current, j.current), M.current ? A.current = j.current : A.current === te && F.current.pos === "bottom" && (F.current = {
			pos: "bottom",
			page: A.current
		}, A.current = j.current, D(["bottom", A.current]));
		let ne = (A.current - 1) * _, re = A.current * _, ie = ee.slice(ne, re);
		Ee(j.current), Te(A.current), N(ie), Q(), Ue(a);
	}, () => {
		S.current && S.current.terminate();
	}), []);
	let ft = ge.stringify(g || {});
	return de(() => (lt(), Ve), [
		we.apiBaseUrl,
		be,
		m,
		ft,
		p,
		Se,
		h,
		Ce
	]), de(() => {
		P?.generation === V.current && (P.emptySnapshot ? s.onEmptySnapshot?.() : We(P.generation));
	}, [P, We]), /* @__PURE__ */ d("div", {
		className: "logs-viewer-wrap-w2",
		children: /* @__PURE__ */ me("div", {
			className: "wrap",
			children: [
				/* @__PURE__ */ d("div", { children: /* @__PURE__ */ d(o, {
					ref: O,
					dataList: Me,
					diffHeight: ye,
					onScroll: ut
				}) }),
				w && /* @__PURE__ */ d(he, {
					size: "middle",
					spinning: w,
					className: _e({ loading: w })
				}),
				!(m && Y) && De > 1 && /* @__PURE__ */ d("div", {
					className: "pg",
					children: /* @__PURE__ */ d("div", {
						className: _e("pg-inner", { "at-top": !0 }),
						children: /* @__PURE__ */ d(oe, {
							page: v,
							disabled: ze,
							resetKey: Le,
							total: De,
							pageSize: _,
							onNext: at,
							onPrev: it,
							onToFirst: st,
							onBackend: ot,
							onJump: ct
						})
					})
				})
			]
		})
	});
});
//#endregion
export { ve as default };
