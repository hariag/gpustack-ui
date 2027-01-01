import e from "../../hooks/useIntl.es.js";
import { formatTime as t } from "../../utils/index.es.js";
import n from "../auto-tooltip/index.es.js";
import r from "../icon-font/index.es.js";
import { round as i } from "lodash";
import a, { forwardRef as o, useCallback as s, useEffect as c, useImperativeHandle as l, useMemo as u } from "react";
import { jsx as d, jsxs as f } from "react/jsx-runtime";
import { Button as p, Dropdown as m, Slider as h } from "antd";
import { DeleteOutlined as g, DownloadOutlined as _ } from "@ant-design/icons";
import { createStyles as v } from "antd-style";
import y from "styled-components";
//#region src/lib/components/audio-player/simple-audio.tsx
var b = y.div`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 8px;
  .ant-slider {
    flex: 1;
  }
  .time {
    color: var(--ant-color-text-tertiary);
  }
`, x = v(({ css: e, token: t }) => ({ wrapper: e`
      position: relative;
      min-width: 360px;
      height: 54px;
      display: flex;
      align-items: center;
      justify-content: flex-start;
      padding: 8px 10px;
      background-color: ${t.darkMode ? "var(--ant-color-fill-secondary)" : "#F1F3F4"};
      border-radius: 28px;
      .inner {
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: flex-start;
        flex: 1;
        gap: 8px;
        .slider {
          display: flex;
          flex-direction: column;
          justify-content: center;
          flex: 1;
          .ant-slider {
            margin: 0;
          }
          &:hover {
            .ant-slider-handle {
              opacity: 1;
              transition: opacity 0.3s ease-in-out;
            }
          }
          &:focus-within {
            .ant-slider-handle {
              opacity: 1;
            }
          }
        }

        .ant-slider-handle {
          opacity: 0;
          &::before {
            background-color: var(--ant-color-bg-spotlight);
            border-radius: 50%;
          }
          &::after {
            display: none;
          }
        }
      }
    ` })), S = {
	rail: {
		borderRadius: "4px",
		backgroundColor: "var(--ant-color-fill-secondary)"
	},
	track: {
		borderRadius: "4px",
		backgroundColor: "var(--ant-color-bg-spotlight)"
	}
}, C = [
	{
		label: "1x",
		value: 1
	},
	{
		label: "2x",
		value: 2
	},
	{
		label: "3x",
		value: 3
	},
	{
		label: "4x",
		value: 4
	}
], w = o((o, v) => {
	let y = e(), { styles: w } = x(), { autoplay: T = !1, speed: E = 1, actions: D = ["delete"], name: O, onDelete: k } = o, A = a.useRef(null), [j, M] = a.useState({
		currentTime: 0,
		duration: 0
	});
	console.log("audioState", O);
	let [N, P] = a.useState(!1), [F, I] = a.useState(!1), [L, R] = a.useState(1), [z, B] = a.useState(E), V = a.useRef(null);
	l(v, () => ({
		play: () => {
			A.current?.play();
		},
		pause: () => {
			A.current?.pause();
		}
	})), s(() => {
		I(!F);
	}, [F]);
	let H = s((e) => {
		B(e), A.current.playbackRate = e;
	}, []), U = s(() => {
		V.current = setInterval(() => {
			M((e) => ({
				currentTime: Math.ceil(A.current?.currentTime || 0),
				duration: e.duration || Math.ceil(A.current?.duration || 0)
			})), (A.current?.paused || A.current?.ended) && (clearInterval(V.current), P(!1), M((e) => ({
				currentTime: A.current?.ended ? 0 : e.currentTime,
				duration: e.duration
			})));
		}, 500);
	}, []), W = s(() => {
		P(!N), N ? A.current?.pause() : A.current?.play();
	}, [N]);
	s((e) => {
		A.current.volume = i(e, 2), R(i(e, 2));
	}, []);
	let G = () => {
		A.current && (A.current.volume = L, A.current.playbackRate = z);
	}, K = s((e) => {
		let t = Math.ceil(A.current?.duration || 0);
		M({
			currentTime: 0,
			duration: t && t !== Infinity ? t : o.duration || 0
		}), P(T);
	}, [T, o.duration]), q = s((e) => {
		A.current.currentTime = e, M((t) => ({
			currentTime: e,
			duration: t.duration
		}));
	}, []), J = s(() => {
		let e = o.url || "", t = o.name, n = document.createElement("a");
		n.href = e, n.download = t || "audio.mp3", document.body.appendChild(n), n.click(), n.remove();
	}, [o.url, o.name]), Y = u(() => [
		{
			key: "download",
			label: y.formatMessage({ id: "common.button.download" }),
			icon: /* @__PURE__ */ d(_, {}),
			onClick: J
		},
		{
			key: "speed",
			label: y.formatMessage({ id: "playground.params.speed" }),
			icon: /* @__PURE__ */ d(r, { type: "icon-play-speed" }),
			children: C.map((e) => ({
				key: e.value,
				label: e.label,
				onClick: () => H(e.value)
			}))
		},
		{
			key: "delete",
			label: y.formatMessage({ id: "common.button.delete" }),
			icon: /* @__PURE__ */ d(g, {}),
			danger: !0,
			onClick: () => {
				A.current && (A.current.pause(), A.current.src = "", A.current.load()), M({
					currentTime: 0,
					duration: 0
				}), P(!1), k?.();
			}
		}
	].filter((e) => D.includes(e.key)), [
		D,
		y,
		J,
		k,
		H
	]);
	return c(() => {
		A.current && G();
	}, [A.current]), c(() => () => {
		clearInterval(V.current);
	}, []), /* @__PURE__ */ f("div", {
		className: w.wrapper,
		style: {
			width: o.width || "100%",
			height: o.height || "60px",
			position: "relative"
		},
		children: [/* @__PURE__ */ f("div", {
			className: "inner",
			children: [
				/* @__PURE__ */ d(p, {
					size: "middle",
					type: "text",
					onClick: W,
					shape: "circle",
					disabled: !j?.duration,
					"aria-label": y.formatMessage({ id: N ? "playground.audio.button.stop" : "playground.audio.button.play" }),
					icon: N ? /* @__PURE__ */ d(r, {
						type: "icon-stopcircle-fill",
						style: { fontSize: "24px" }
					}) : /* @__PURE__ */ d(r, {
						type: "icon-playcircle-fill",
						style: { fontSize: "24px" }
					})
				}),
				/* @__PURE__ */ f("div", {
					className: "slider",
					children: [/* @__PURE__ */ d("div", {
						className: "flex-center flex-between file-name",
						children: /* @__PURE__ */ d(n, {
							ghost: !0,
							maxWidth: 200,
							children: /* @__PURE__ */ d("span", { children: O })
						})
					}), /* @__PURE__ */ f(b, { children: [/* @__PURE__ */ d("span", {
						className: "time",
						children: t(j.currentTime)
					}), /* @__PURE__ */ d(h, {
						tooltip: { open: !1 },
						min: 0,
						step: 1,
						styles: S,
						max: j.duration,
						value: j.currentTime,
						onChange: q
					})] })]
				}),
				/* @__PURE__ */ d(m, {
					menu: { items: Y },
					trigger: ["click"],
					children: /* @__PURE__ */ d(p, {
						icon: /* @__PURE__ */ d(r, { type: "icon-more" }),
						type: "text",
						size: "middle",
						shape: "circle",
						"aria-label": y.formatMessage({ id: "common.button.more" })
					})
				})
			]
		}), /* @__PURE__ */ d("audio", {
			crossOrigin: "anonymous",
			autoPlay: T,
			src: o.url,
			ref: A,
			preload: "metadata",
			style: {
				opacity: 0,
				position: "absolute",
				left: "-9999px"
			},
			onPlay: U,
			onLoadedMetadata: K
		})]
	});
}), T = a.memo(w);
//#endregion
export { T as default };
