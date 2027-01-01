import e from "./speech-item.es.js";
import "react";
import { jsx as t } from "react/jsx-runtime";
//#region src/lib/components/speech-content/index.tsx
var n = (n) => /* @__PURE__ */ t("div", { children: n.dataList.map((r) => /* @__PURE__ */ t(e, {
	...r,
	streamPlayer: n.streamPlayer,
	onPlay: n.onPlay,
	onPause: n.onPause,
	ref: n.playerRef,
	analyserData: n.analyserData
}, r.uid)) });
//#endregion
export { n as default };
