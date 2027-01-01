import e from "../../hooks/useIntl.es.js";
import t from "../audio-animation/index.es.js";
import n from "../audio-player/raw-audio-player.es.js";
/* empty css                */
/* empty css                          */
import r, { throttle as i } from "lodash";
import { forwardRef as a, useCallback as o, useImperativeHandle as s, useMemo as c, useRef as l, useState as u } from "react";
import { Fragment as d, jsx as f, jsxs as p } from "react/jsx-runtime";
import { Button as m, Slider as h, Tooltip as g } from "antd";
import _ from "dayjs";
import { DownloadOutlined as v, PauseCircleOutlined as y, PlayCircleOutlined as b } from "@ant-design/icons";
//#region src/lib/components/speech-content/speech-item.tsx
var x = a((a, x) => {
	let S = e(), [C, w] = u(a.autoplay), [T, E] = u(0), [ee, D] = u({
		width: 900,
		height: 0
	}), [O, k] = u(0), [A, j] = u(null), [M, N] = u({
		data: new Uint8Array(128),
		analyser: null
	}), P = l(null), F = l(null), I = c(() => a.audioUrl?.startsWith("pcm-stream://"), [a.audioUrl]), L = I ? a.streamPlayer : void 0, R = L ? !!L.isPlaying : C;
	s(x, () => ({ playerRef: F.current }), [F.current]);
	let z = () => {
		F.current?.pause(), a.onPause?.();
	}, B = async () => {
		await F.current?.wavesurfer.current?.play(), a.onPlay?.();
	}, V = async () => {
		if (I) {
			R ? a.onPause?.() : a.onPlay?.();
			return;
		}
		try {
			if (F.current?.wavesurfer.current?.isPlaying()) {
				z(), w(!1);
				return;
			} else await B(), w(!0);
		} catch (e) {
			console.log("error:", e);
		}
	}, H = o((e, t) => {
		N((n) => ({
			data: e,
			analyser: t
		}));
	}, []), U = o(() => {
		w(!1);
	}, []), W = o(() => {
		w(!0);
	}, []), G = o(() => {
		w(!1);
	}, []), K = i((e) => {
		k(e);
	}, 100), q = (e) => {
		K(e);
	};
	o((e) => {
		D({
			width: e.width,
			height: e.height
		});
	}, []);
	let J = r.debounce((e) => {
		F.current?.seekTo(e / T), k(e);
	}, 200), Y = (e) => {
		if (L) {
			j(e);
			return;
		}
		J(e);
	}, X = (e) => {
		L && (j(null), L.onSeek?.(e));
	}, Z = o((e) => {
		E(e);
	}, []), Q = () => a.format === "pcm" ? "wav" : a.format, $ = o(() => {
		let e = L?.downloadUrl || a.audioUrl || "", t = `audio-${_().format("YYYYMMDDHHmmss")}.${Q()}`, n = document.createElement("a");
		n.href = e, n.download = t, document.body.appendChild(n), n.click(), n.remove();
	}, [a.audioUrl, a.format]), te = () => {
		let e = !!a.audioUrl && T > 0, t = !!L && !L.duration, n = L ? L.duration || 0 : T, i = t ? 0 : L ? A ?? L.currentTime ?? 0 : O, o = L ? !0 : e, s = L ? !t : e, c = L ? !!L.downloadUrl : e;
		return /* @__PURE__ */ p("div", { children: [/* @__PURE__ */ f(h, {
			className: "slider-progress",
			value: i,
			max: n,
			step: .01,
			disabled: !s,
			onChange: Y,
			onChangeComplete: X
		}), /* @__PURE__ */ p("div", {
			className: "speech-actions",
			children: [
				/* @__PURE__ */ f("span", {
					className: "tags",
					children: /* @__PURE__ */ f("span", {
						className: "item",
						children: a.format
					})
				}),
				/* @__PURE__ */ f("span", {
					className: "duration",
					children: t ? "" : r.round(i, 2) || r.round(n, 2)
				}),
				/* @__PURE__ */ p("div", {
					className: "actions",
					children: [/* @__PURE__ */ f(g, {
						title: R ? S.formatMessage({ id: "playground.audio.button.stop" }) : S.formatMessage({ id: "playground.audio.button.play" }),
						children: /* @__PURE__ */ f(m, {
							disabled: !o,
							onClick: V,
							icon: f(R ? y : b, { className: "font-size-16" }),
							type: "text",
							size: "small",
							"aria-label": R ? S.formatMessage({ id: "playground.audio.button.stop" }) : S.formatMessage({ id: "playground.audio.button.play" })
						})
					}), /* @__PURE__ */ f(g, {
						title: S.formatMessage({ id: "playground.audio.button.download" }),
						children: /* @__PURE__ */ f(m, {
							disabled: !c,
							onClick: $,
							icon: /* @__PURE__ */ f(v, { className: "font-size-16" }),
							type: "text",
							size: "small",
							"aria-label": S.formatMessage({ id: "playground.audio.button.download" })
						})
					})]
				})
			]
		})] });
	};
	return /* @__PURE__ */ p("div", { children: [/* @__PURE__ */ f("div", {
		className: "speech-item",
		children: /* @__PURE__ */ f("div", {
			className: "wrapper",
			style: {
				height: 120,
				width: "100%"
			},
			ref: P,
			children: /* @__PURE__ */ p(d, { children: [!I && /* @__PURE__ */ f(n, {
				...a,
				url: a.audioUrl,
				onReady: Z,
				onEnded: U,
				onPlay: W,
				onPause: G,
				onAnalyse: H,
				onAudioProcess: q,
				ref: F
			}), R && (a.analyserData?.analyser?.current || M.analyser?.current) && /* @__PURE__ */ f(t, {
				maxBarCount: 100,
				amplitude: 60,
				fixedHeight: !0,
				height: 120,
				width: 800,
				analyserData: a.analyserData || M
			})] })
		})
	}), te()] });
});
//#endregion
export { x as default };
