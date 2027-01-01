import e from "../../hooks/useIntl.es.js";
import t from "../drop-down-actions/index.es.js";
import n from "../upload-image/index.es.js";
import "react";
import { jsx as r, jsxs as i } from "react/jsx-runtime";
import { Button as a } from "antd";
import { LinkOutlined as o, PictureOutlined as s, UploadOutlined as c } from "@ant-design/icons";
//#region src/lib/components/upload-image-button/index.tsx
var l = ({ size: l = "middle", onOpenChange: u, onUpdateImgList: d, onAddFromUrl: f }) => {
	let p = e();
	return /* @__PURE__ */ r(t, {
		onOpenChange: u,
		placement: "topLeft",
		menu: { items: [{
			label: /* @__PURE__ */ i(n, {
				handleUpdateImgList: d,
				size: "middle",
				children: [/* @__PURE__ */ r(c, { className: "m-r-8" }), p.formatMessage({ id: "playground.img.upload" })]
			}),
			key: "upload_image"
		}, {
			label: p.formatMessage({ id: "playground.uploadImage.url.button" }),
			key: "add_image_url",
			icon: /* @__PURE__ */ r(o, {}),
			onClick: f
		}] },
		children: /* @__PURE__ */ r(a, {
			type: "text",
			size: l,
			icon: /* @__PURE__ */ r(s, {}),
			onClick: (e) => {
				e.stopPropagation();
			}
		})
	});
};
//#endregion
export { l as default };
