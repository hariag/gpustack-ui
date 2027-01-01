import e from "../../hooks/useIntl.es.js";
import { forwardRef as t } from "react";
import { jsx as n, jsxs as r } from "react/jsx-runtime";
import { Button as i, Input as a, Tooltip as o } from "antd";
import { DeleteOutlined as s } from "@ant-design/icons";
import c from "styled-components";
//#region src/lib/components/image-url-input/index.tsx
var l = c.div`
  position: relative;
  .del-btn {
    display: none;
    position: absolute;
    right: 8px;
    top: 50%;
    transform: translateY(-50%);
    border-radius: var(--ant-border-radius);
    background: var(--ant-color-bg-container);
  }
  &:hover {
    .del-btn {
      display: flex;
    }
  }
`, u = t(({ open: t = !1, inputProps: c, onSubmit: u, onClose: d, onEscape: f }, p) => {
	let m = e();
	return /* @__PURE__ */ n(o, {
		open: t,
		title: m.formatMessage({ id: "playground.uploadImage.url.invalid" }),
		children: /* @__PURE__ */ r(l, { children: [/* @__PURE__ */ n(a, {
			...c,
			ref: p,
			status: t ? "error" : "",
			placeholder: m.formatMessage({ id: "playground.uploadImage.url.holder" }),
			style: {
				width: 360,
				height: 32
			},
			onBlur: u,
			onPressEnter: u,
			onKeyDown: f
		}), /* @__PURE__ */ n("div", {
			className: "del-btn",
			children: /* @__PURE__ */ n(i, {
				onMouseDown: (e) => e.preventDefault(),
				onClick: d,
				icon: /* @__PURE__ */ n(s, {}),
				size: "small",
				type: "text"
			})
		})] })
	});
});
//#endregion
export { u as default };
