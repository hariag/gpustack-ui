import { Suspense as e, lazy as t } from "react";
import { jsx as n } from "react/jsx-runtime";
import { Flex as r } from "antd";
import { LoadingOutlined as i } from "@ant-design/icons";
//#region src/lib/components/json-editor/index.tsx
var a = t(() => import("../yaml-editor/editor.es.js").then(({ JsonEditorInner: e }) => ({ default: e })));
function o({ height: t = 380, ...o }) {
	return /* @__PURE__ */ n(e, {
		fallback: /* @__PURE__ */ n(r, {
			align: "center",
			justify: "center",
			style: { height: t },
			children: /* @__PURE__ */ n(i, { style: { fontSize: 24 } })
		}),
		children: /* @__PURE__ */ n(a, {
			...o,
			height: t
		})
	});
}
//#endregion
export { o as default };
