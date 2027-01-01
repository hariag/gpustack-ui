import e, { forwardRef as t, useCallback as n, useEffect as r, useImperativeHandle as i, useRef as a } from "react";
import { jsx as o } from "react/jsx-runtime";
//#region src/lib/components/audio-player/raw-audio-player.tsx
var s = t((t, s) => {
	let { autoplay: c = !1 } = t, l = e.useRef(null), u = a(null), d = a(null), f = a(null), p = n(() => {
		u.current = new (window.AudioContext || window.webkitAudioContext)(), d.current = u.current.createAnalyser(), d.current.fftSize = 512, f.current = new Uint8Array(d.current.frequencyBinCount);
	}, []), m = n(() => {
		u.current.createMediaElementSource(l.current).connect(d.current), d.current.connect(u.current.destination);
	}, []), h = n(() => {
		if (!u.current) try {
			p(), m();
		} catch (e) {
			if (console.error("Failed to init audio context:", e), u.current) {
				try {
					u.current.close();
				} catch (e) {
					console.error("Failed to close audio context after initialization failure:", e);
				}
				u.current = null;
			}
		}
	}, [p, m]), g = a(t);
	g.current = t;
	let _ = a();
	_.current ||= {
		play: () => {
			g.current.onAnalyse?.(f.current, d), g.current.onPlay?.();
		},
		pause: () => {
			g.current.onAnalyse?.(f.current, d), g.current.onPause?.();
		},
		timeupdate: () => {
			let e = l.current?.currentTime || 0;
			g.current.onTimeUpdate?.(), g.current.onAudioProcess?.(e);
		},
		ended: () => {
			g.current.onEnded?.();
		},
		canplay: () => {
			g.current.onCanPlay?.();
		},
		loadeddata: () => {
			h(), g.current.onLoadedData?.();
		},
		seeked: () => {
			g.current.onSeeked?.();
		},
		seeking: () => {
			g.current.onSeeking?.();
		},
		volumechange: () => {
			g.current.onVolumeChange?.();
		},
		playing: () => {
			g.current.onPlaying?.();
		},
		loadedmetadata: () => {
			let e = l.current?.duration || 0;
			g.current.onLoadedMetadata?.(e), g.current.onReady?.(e);
		}
	};
	let v = () => {
		h(), u.current?.state === "suspended" && u.current.resume();
	};
	return i(s, () => ({
		play: () => {
			l.current && (v(), l.current.currentTime >= l.current.duration && (l.current.currentTime = 0), l.current.play());
		},
		pause: () => {
			l.current?.pause();
		},
		seekTo: (e) => {
			l.current && l.current.duration && (l.current.currentTime = e * l.current.duration);
		},
		wavesurfer: { current: {
			play: () => l.current ? (v(), l.current.currentTime >= l.current.duration && (l.current.currentTime = 0), l.current.play()) : Promise.resolve(),
			isPlaying: () => l.current ? !l.current?.paused : !1
		} }
	})), r(() => {
		let e = l.current, t = _.current;
		if (!(!e || !t)) return Object.entries(t).forEach(([t, n]) => {
			e.addEventListener(t, n);
		}), () => {
			Object.entries(t).forEach(([t, n]) => {
				e.removeEventListener(t, n);
			}), u.current &&= (u.current.close(), null);
		};
	}, []), r(() => {
		l.current && t.url && l.current.load();
	}, [t.url]), /* @__PURE__ */ o("audio", {
		controls: !0,
		autoPlay: c,
		src: t.url,
		ref: l,
		style: {
			position: "absolute",
			left: "-9999px",
			opacity: 0
		},
		preload: "metadata"
	});
});
//#endregion
export { s as default };
