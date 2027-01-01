import e from "../../hooks/useIntl.es.js";
import { forwardRef as t, useImperativeHandle as n, useRef as r } from "react";
import { jsx as i } from "react/jsx-runtime";
import { Button as a } from "antd";
import "@ant-design/icons";
import o from "styled-components";
import { Resizable as s } from "re-resizable";
//#region src/lib/components/terminal-tabs/resize-panel.tsx
o(a)`
  position: absolute;
  padding: 0;
  top: -12px;
  font-size: var(--font-size-base);
  left: calc(50% + 10px);
  transform: translateX(-50%);
  background: none !important;
  cursor: ns-resize;
  &::hover {
    background: none !important;
  }
`;
var c = t((t, a) => {
	let { defaultWidth: o, defaultHeight: c = 180, minHeight: l = 180, maxHeight: u = 400, children: d, onReSize: f, onReSizeStop: p, ...m } = t;
	e();
	let h = r(null);
	return n(a, () => ({ container: h.current })), /* @__PURE__ */ i(s, {
		ref: h,
		enable: { top: !0 },
		defaultSize: {
			height: c,
			width: o
		},
		handleComponent: { top: void 0 },
		maxHeight: u,
		minHeight: l,
		onResize: f,
		onResizeStop: p,
		...m,
		children: d
	});
});
//#endregion
export { c as default };
