import e from "../../hooks/useIntl.es.js";
import { formatTime as t } from "../../utils/index.es.js";
import n from "./index.module.es.js";
import { round as r } from "lodash";
import i, { forwardRef as a, useCallback as o, useEffect as s, useImperativeHandle as c } from "react";
import { jsx as l, jsxs as u } from "react/jsx-runtime";
import { Button as d, Slider as f, Tooltip as p } from "antd";
import { FastBackwardOutlined as m, FastForwardOutlined as h, PauseCircleFilled as g, PlayCircleFilled as _ } from "@ant-design/icons";
//#region src/lib/components/audio-player/index.tsx
var v = {
	min: .5,
	max: 2,
	step: .25
}, y = a((a, y) => {
	let b = e(), { autoplay: x = !1, speed: S = 1, extra: C } = a, w = i.useRef(null), [T, E] = i.useState({
		currentTime: 0,
		duration: 0
	}), [D, O] = i.useState(!1), [k, A] = i.useState(!1), [j, M] = i.useState(1), [N, P] = i.useState(S), F = i.useRef(null);
	c(y, () => ({
		play: () => {
			w.current?.play();
		},
		pause: () => {
			w.current?.pause();
		}
	})), o(() => {
		A(!k);
	}, [k]), o((e) => {
		P(e), w.current.playbackRate = e;
	}, []);
	let I = o(() => {
		console.log("audio play"), F.current = setInterval(() => {
			E((e) => ({
				currentTime: Math.ceil(w.current?.currentTime || 0),
				duration: e.duration || Math.ceil(w.current?.duration || 0)
			})), (w.current?.paused || w.current?.ended) && (clearInterval(F.current), O(!1), E((e) => ({
				currentTime: w.current?.ended ? 0 : e.currentTime,
				duration: e.duration
			})));
		}, 500);
	}, []), L = o(() => {
		O(!D), D ? w.current?.pause() : w.current?.play();
	}, [D]);
	o((e) => {
		w.current.volume = r(e, 2), M(r(e, 2));
	}, []);
	let R = () => {
		w.current && (w.current.volume = j, w.current.playbackRate = N);
	}, z = o((e) => {
		let t = Math.ceil(w.current?.duration || 0);
		E({
			currentTime: 0,
			duration: t && t !== Infinity ? t : a.duration || 0
		}), O(x);
	}, [x, a.duration]), B = o((e) => {
		w.current.currentTime = e, E((t) => ({
			currentTime: e,
			duration: t.duration
		}));
	}, []);
	return o(() => {
		let e = a.url || "", t = a.name, n = document.createElement("a");
		n.href = e, n.download = t, document.body.appendChild(n), n.click(), n.remove();
	}, [a.url, a.name]), s(() => {
		w.current && R();
	}, [w.current]), s(() => () => {
		clearInterval(F.current);
	}, []), /* @__PURE__ */ u("div", {
		className: n["player-wrap"],
		style: { width: a.width || "100%" },
		children: [/* @__PURE__ */ l("div", {
			className: n["player-ui"],
			children: /* @__PURE__ */ l("div", {
				className: n["play-content"],
				children: /* @__PURE__ */ u("div", {
					className: n["progress-bar"],
					children: [
						/* @__PURE__ */ l("span", {
							className: n["file-name"],
							children: a.name
						}),
						/* @__PURE__ */ l("div", {
							className: n.slider,
							children: /* @__PURE__ */ l("div", {
								className: n["slider-inner"],
								children: /* @__PURE__ */ l(f, {
									tooltip: { open: !1 },
									min: 0,
									step: 1,
									styles: { rail: {} },
									max: T.duration,
									value: T.currentTime,
									onChange: B
								})
							})
						}),
						/* @__PURE__ */ u("div", {
							className: n.controls,
							children: [/* @__PURE__ */ u("div", {
								className: "flex-center",
								children: [
									/* @__PURE__ */ l("span", {
										className: n.time,
										children: t(T.currentTime)
									}),
									/* @__PURE__ */ l(p, {
										title: b.formatMessage({ id: "playground.audio.button.slow" }),
										children: /* @__PURE__ */ l(d, {
											type: "text",
											size: "small",
											className: n.backward,
											disabled: N === v.min || N < v.min,
											onClick: () => {
												P((e) => {
													if (e - v.step < v.min) return v.min;
													let t = e - v.step;
													return w.current.playbackRate = t, t;
												});
											},
											"aria-label": b.formatMessage({ id: "playground.audio.button.slow" }),
											children: /* @__PURE__ */ l(m, { style: { fontSize: "20px" } })
										})
									}),
									/* @__PURE__ */ l("span", {
										className: n["play-btn"],
										children: /* @__PURE__ */ l(d, {
											size: "middle",
											type: "text",
											onClick: L,
											style: { height: 22 },
											disabled: !T?.duration,
											icon: l(D ? g : _, { style: { fontSize: "22px" } })
										})
									}),
									/* @__PURE__ */ l(p, {
										title: b.formatMessage({ id: "playground.audio.button.fast" }),
										children: /* @__PURE__ */ l(d, {
											type: "text",
											size: "small",
											className: n.forward,
											disabled: N === v.max || N > v.max,
											onClick: () => {
												P((e) => {
													if (e + v.step > v.max) return v.max;
													let t = e + v.step;
													return w.current.playbackRate = t, t;
												});
											},
											children: /* @__PURE__ */ l(h, { style: { fontSize: "20px" } })
										})
									}),
									/* @__PURE__ */ l("span", {
										className: n.time,
										children: t(T.duration)
									})
								]
							}), C]
						})
					]
				})
			})
		}), /* @__PURE__ */ l("audio", {
			crossOrigin: "anonymous",
			autoPlay: x,
			src: a.url,
			ref: w,
			preload: "metadata",
			style: {
				opacity: 0,
				position: "absolute",
				left: "-9999px"
			},
			onPlay: I,
			onLoadedMetadata: z
		})]
	});
});
//#endregion
export { y as default };
