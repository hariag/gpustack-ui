import e from "../../hooks/useIntl.es.js";
import { convertFileSize as t } from "../../utils/index.es.js";
import "react";
import { jsx as n, jsxs as r } from "react/jsx-runtime";
import { Button as i, Tooltip as a, Upload as o, message as s } from "antd";
import { UploadOutlined as c } from "@ant-design/icons";
//#region src/lib/components/upload-audio/index.tsx
var l = (l) => {
	let [u, d] = s.useMessage(), { icon: f, accept: p, type: m, size: h = "large", shape: g = "circle" } = l, _ = e(), v = (e) => !1, y = (e) => l.maxFileSize && e.size > l.maxFileSize ? (u.open({
		type: "warning",
		content: _.formatMessage({ id: "playground.uploadfile.sizeError" }, { size: `${t(l.maxFileSize)}` })
	}), !1) : !0;
	return /* @__PURE__ */ r(a, {
		styles: { container: {
			maxWidth: 290,
			width: "max-content"
		} },
		title: _.formatMessage({ id: "playground.audio.uploadfile.tips" }, { formats: l.accept }),
		children: [/* @__PURE__ */ n(o, {
			beforeUpload: v,
			onChange: (e) => {
				y(e.file) && l.onChange?.(e);
			},
			accept: l.accept,
			multiple: !1,
			maxCount: 1,
			showUploadList: !1,
			fileList: [],
			children: /* @__PURE__ */ n("div", {
				style: {
					display: "flex",
					flexDirection: "column",
					alignItems: "center",
					gap: 16
				},
				children: /* @__PURE__ */ n(i, {
					size: h,
					icon: f ?? /* @__PURE__ */ n(c, {}),
					type: l.type ?? "text",
					shape: g,
					"aria-label": _.formatMessage({ id: "common.button.upload" })
				})
			})
		}), d]
	});
};
//#endregion
export { l as default };
