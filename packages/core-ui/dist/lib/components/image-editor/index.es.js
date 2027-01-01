import e from "./hooks/use-drawing.es.js";
import t from "./hooks/use-zoom.es.js";
import n from "./index.module.es.js";
import { ImageActionsBar as r, ToolsBar as i } from "./tools-bar.es.js";
import a, { forwardRef as o, useCallback as s, useEffect as c, useImperativeHandle as ee, useMemo as te, useRef as l, useState as u } from "react";
import { jsx as d, jsxs as f } from "react/jsx-runtime";
import { Spin as p } from "antd";
import m from "dayjs";
import ne from "classnames";
import h from "styled-components";
//#region src/lib/components/image-editor/index.tsx
var g = h.div`
  position: absolute;
  top: 0;
  bottom: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  width: ${(e) => `${e.width ? `${e.width}px` : "100%"}`};
  z-index: 100;
`, re = (e) => {
	let { width: t, height: n } = e;
	return /* @__PURE__ */ d(g, {
		width: t,
		height: n,
		children: /* @__PURE__ */ d(p, {
			spinning: !0,
			size: "middle"
		})
	});
}, ie = "rgba(0, 0, 255, 0.3)", _ = o(({ loading: a, imageSrc: o, disabled: p, imageStatus: h, maskUpload: g, accept: _, onSave: v, onScaleImageSize: ae, handleUpdateImageList: oe, handleUpdateMaskList: se }, ce) => {
	let y = l(null), b = l(null), x = l(null), [S, le] = u(60), C = l({
		x: 0,
		y: 0
	}), w = l(!1), [T, E] = u(!1), D = l(null), [O, ue] = u({
		width: 0,
		height: 0,
		loading: !1
	}), { canvasRef: k, overlayCanvasRef: A, offscreenCanvasRef: j, cursorRef: M, strokesRef: N, currentStroke: P, mouseDownState: de, autoScale: F, baseScale: I, maskStorkeRef: L, isLoadingMaskRef: R, setMaskStrokes: z, draw: fe, drawStroke: pe, startDrawing: me, endDrawing: B, handleMouseMove: he, handleMouseLeave: ge, handleMouseEnter: _e, saveImage: V, resetCanvas: ve, creatOffscreenCanvas: ye, generateMask: H, getTransformLineWidth: be, getTransformedPoint: xe, setStrokes: U, setTransform: Se, clearOverlayCanvas: W, clearCanvas: Ce, fitView: we, handleMouseDown: G, handleMouseUp: K } = e({
		lineWidth: S,
		translatePos: C,
		isDisabled: p,
		invertMask: T,
		maskUpload: g,
		onSave: v
	}), { handleOnWheel: Te, setActiveScale: Ee, activeScale: q } = t({
		overlayCanvasRef: A,
		canvasRef: k,
		offscreenCanvasRef: j,
		cursorRef: M,
		lineWidth: S,
		translatePos: C,
		autoScale: F,
		baseScale: I,
		isLoadingMaskRef: R
	}), J = te(() => p || T || !!g?.length, [
		p,
		T,
		g
	]), De = s(() => {
		let e = k.current, t = A.current, n = j.current;
		t.width = e.width, t.height = e.height, n.width = e.width, n.height = e.height;
	}, []), Oe = s(() => {
		let e = H(), t = document.createElement("a");
		t.download = `mask_${m().format("YYYYMMDDHHmmss")}.png`, t.href = e || "", t.click();
	}, [H]), Y = s(() => {
		W(), U([]), z([]), V(), P.current = [], console.log("Resetting strokes", P.current);
	}, []), X = (e, t) => {
		try {
			if (!e.length && !t?.length) return;
			R.current = !0;
			let n = new OffscreenCanvas(A.current.width, A.current.height);
			b.current ||= new Worker(new URL(
				/* @vite-ignore */
				"" + new URL("../../../assets/offscreen-worker-DL5yJmAw.js", import.meta.url).href,
				"" + import.meta.url
			), { type: "module" }), b.current.onmessage = (e) => {
				e.data.type === "done" && e.data.imageData && (console.log("load mask done"), A.current.getContext("2d").putImageData(e.data.imageData, 0, 0), R.current = !1, V());
			}, b.current?.postMessage({
				canvas: n,
				type: "init"
			}, [n]), b.current?.postMessage({
				type: "draw",
				maskStrokes: e,
				strokes: t || []
			});
		} catch (e) {
			console.log("error---", e);
		}
	}, Z = async (e) => {
		if (!e.length && !L.current.length) {
			W();
			return;
		}
		X(L.current, e);
	}, Q = s(() => {
		if (N.current.length === 0 && L.current.length === 0) {
			W();
			return;
		}
		let e = N.current.length, t = N.current.slice(0, -1);
		U(t), !t.length && e === 0 && L.current.length && z([]), clearTimeout(D.current), D.current = setTimeout(() => {
			Z(t);
		}, 100);
	}, []), ke = () => {
		let e = k.current, t = document.createElement("a");
		t.download = `image_${m().format("YYYYMMDDHHmmss")}.png`, t.href = e.toDataURL("image/png"), t.click(), t.remove();
	}, Ae = () => {
		if (!o) return;
		let e = new Image();
		e.src = o, e.onload = () => {
			let t = document.createElement("canvas");
			t.width = h.width, t.height = h.height, t.getContext("2d").drawImage(e, 0, 0, t.width, t.height);
			let n = t.toDataURL("image/png"), r = `${t.width}x${t.height}_${m().format("YYYYMMDDHHmmss")}.png`, i = document.createElement("a");
			i.href = n, i.download = r, document.body.appendChild(i), i.click(), i.remove();
		};
	}, je = () => {
		h.isOriginal ? ke() : Ae();
	}, $ = s(async () => {
		if (!(!x.current || !k.current)) return new Promise((e) => {
			let t = new Image();
			t.src = o, t.onload = () => {
				let n = k.current, r = n.getContext("2d"), i = x.current;
				I.current = Math.min(i.offsetWidth / t.width, i.offsetHeight / t.height, 1), n.width = t.width, n.height = t.height, F.current = 1, ye(), De(), Ce(), r.drawImage(t, 0, 0, n.width, n.height), e();
			};
		});
	}, [o]), Me = (e) => {
		let t = A.current.getContext("2d");
		if (t) if (e) {
			let e = A.current.width, n = A.current.height;
			W();
			let r = new OffscreenCanvas(A.current.width, A.current.height);
			y.current ||= new Worker(new URL(
				/* @vite-ignore */
				"" + new URL("../../../assets/invert-worker-CFNPVgCi.js", import.meta.url).href,
				"" + import.meta.url
			), { type: "module" }), y.current.onmessage = (e) => {
				e.data.type === "done" && e.data.imageData && (A.current.getContext("2d").putImageData(e.data.imageData, 0, 0), R.current = !1, V());
			}, y.current?.postMessage({
				canvas: r,
				type: "init"
			}, [r]);
			let i = t.getImageData(0, 0, e, n);
			y.current?.postMessage({
				type: "draw",
				width: i.width,
				height: i.height,
				strokes: N.current,
				maskStrokes: L.current
			});
		} else Z(N.current);
	}, Ne = () => {
		M.current.style.width = `${S * F.current}px`, M.current.style.height = `${S * F.current}px`;
	}, Pe = s(async () => {
		await $(), ae?.({
			width: k.current.width,
			height: k.current.height
		}), h.isResetNeeded ? (Y(), ve()) : (N.current.length || L.current.length) && h.isOriginal && !w.current ? Z(N.current) : (N.current.length || L.current.length) && h.isOriginal && w.current && Me(!0), console.log("Image status:", h, w.current), Ne();
	}, [
		$,
		h.isOriginal,
		h.isResetNeeded
	]), Fe = () => {
		we(), Ee(F.current), Ne();
	}, Ie = (e) => {
		le(e), M.current.style.width = `${e}px`, M.current.style.height = `${e}px`;
	}, Le = (e) => {
		w.current = e.target.checked, Me(e.target.checked), E(e.target.checked);
	};
	c(() => {
		Pe();
	}, [Pe]), c(() => {
		let e = (e) => {
			(e.ctrlKey || e.metaKey) && e.key === "z" && !w.current && Q();
		};
		return window.addEventListener("keydown", e), () => {
			window.removeEventListener("keydown", e);
		};
	}, []), c(() => (window.addEventListener("mousedown", G), window.addEventListener("mouseup", K), () => {
		clearTimeout(D.current), window.removeEventListener("mousedown", G), window.removeEventListener("mouseup", K);
	}), [G, K]);
	let Re = () => {
		E(!1), Z(N.current), V();
	};
	return ee(ce, () => ({
		clearMask: Re,
		loadMaskPixs: async function(e) {
			z(e), U([]), Se(), W(), X(e);
		}
	})), c(() => (y.current = new Worker(new URL(
		/* @vite-ignore */
		"" + new URL("../../../assets/invert-worker-CFNPVgCi.js", import.meta.url).href,
		"" + import.meta.url
	), { type: "module" }), b.current = new Worker(new URL(
		/* @vite-ignore */
		"" + new URL("../../../assets/offscreen-worker-DL5yJmAw.js", import.meta.url).href,
		"" + import.meta.url
	), { type: "module" }), () => {
		y.current?.terminate(), b.current?.terminate();
	}), []), c(() => {
		g?.length && W();
	}, [g]), c(() => {
		J && M.current && (M.current.style.display = "none");
	}, [J]), /* @__PURE__ */ f("div", {
		className: n["editor-wrapper"],
		children: [/* @__PURE__ */ f("div", {
			className: "flex-between",
			children: [/* @__PURE__ */ d(i, {
				handleBrushSizeChange: Ie,
				undo: Q,
				onClear: Y,
				handleFitView: Fe,
				handleUpdateImageList: oe,
				handleUpdateMaskList: se,
				disabled: J,
				lineWidth: S,
				invertMask: T,
				loading: a,
				accept: _
			}), /* @__PURE__ */ d(r, {
				handleOnChangeMask: Le,
				invertMask: T,
				downloadMask: Oe,
				download: je,
				isOriginal: h.isOriginal,
				disabled: p || !!g?.length,
				maskUpload: g
			})]
		}), /* @__PURE__ */ f("div", {
			className: n["editor-content"],
			ref: x,
			style: {
				position: "relative",
				width: "100%",
				height: "100%",
				flex: 1
			},
			children: [
				O.loading && /* @__PURE__ */ d(re, {
					width: O.width,
					height: O.height
				}),
				/* @__PURE__ */ d("canvas", {
					ref: k,
					style: {
						position: "absolute",
						zIndex: 1
					}
				}),
				/* @__PURE__ */ d("canvas", {
					ref: A,
					className: ne(n["overlay-canvas"], { [n["overlay-canvas--disabled"]]: J }),
					style: {
						position: "absolute",
						zIndex: 10,
						cursor: "none"
					},
					onMouseDown: (e) => {
						R.current || (G(), me(e));
					},
					onMouseUp: (e) => {
						R.current || (K(), B(e));
					},
					onMouseEnter: _e,
					onWheel: Te,
					onMouseMove: (e) => {
						R.current || (he(e), fe(e));
					},
					onMouseLeave: (e) => {
						R.current || (B(e), ge());
					}
				}),
				/* @__PURE__ */ d("div", {
					ref: M,
					style: {
						display: "none",
						position: "fixed",
						width: S * q,
						height: S * q,
						backgroundColor: ie,
						borderRadius: "50%",
						pointerEvents: "none",
						cursor: "none",
						zIndex: 5
					}
				})
			]
		})]
	});
}), v = a.memo(_);
//#endregion
export { v as default };
