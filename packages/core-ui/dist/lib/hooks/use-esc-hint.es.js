import e from "./useIntl.es.js";
import t from "../config/hotkeys.es.js";
import { throttle as n } from "lodash";
import { useEffect as r, useMemo as i, useRef as a, useState as o } from "react";
import { jsx as s } from "react/jsx-runtime";
import { createStyles as c } from "antd-style";
import { useHotkeys as l } from "react-hotkeys-hook";
//#region src/lib/hooks/use-esc-hint.tsx
var u = c(({ css: e, token: t }) => ({ hintOverlay: e`
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background: var(--color-esc-hint-bg);
    color: ${t.colorTextLightSolid};
    padding: 16px 24px;
    border-radius: 4px;
    z-index: 2000;
    font-size: 14px;
    pointer-events: none;
    animation: fadeInOut 2s ease-in-out;
    @keyframes fadeInOut {
      0% {
        opacity: 0;
      }
      10% {
        opacity: 1;
      }
      90% {
        opacity: 1;
      }
      100% {
        opacity: 0;
      }
    }
  ` }));
function d(c) {
	let { enabled: d = !0, message: f, throttleDelay: p = 3e3 } = c || {}, m = e(), { styles: h } = u(), [g, _] = o(!1), v = a(null), y = a(!1), b = i(() => n(() => {
		y.current || (y.current = !0, _(!0), v.current && clearTimeout(v.current), v.current = setTimeout(() => {
			_(!1), y.current = !1;
		}, 2e3));
	}, p, {
		leading: !0,
		trailing: !1
	}), [p]);
	return l(t.ESC, () => {
		d && b();
	}, { enabled: d }), r(() => () => {
		v.current && clearTimeout(v.current), b.cancel();
	}, [b]), { EscHint: g ? /* @__PURE__ */ s("div", {
		className: h.hintOverlay,
		children: f || m.formatMessage({ id: "common.tips.escape.disable" })
	}) : null };
}
//#endregion
export { d as useEscHint };
