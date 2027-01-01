import e from "../../hooks/useIntl.es.js";
import t from "../overlay-scroller/index.es.js";
import n from "./style.module.es.js";
import { forwardRef as r, useImperativeHandle as i } from "react";
import { jsx as a, jsxs as o } from "react/jsx-runtime";
import { Button as s, Form as c } from "antd";
import { CloseOutlined as l } from "@ant-design/icons";
import u from "classnames";
//#region src/lib/components/filter-form/index.tsx
var d = r(({ children: r, open: d, width: f = 300, contentHeight: p = 400, initialValues: m = {}, styles: h, onClose: g, onClear: _, onValuesChange: v }, y) => {
	let b = e(), [x] = c.useForm(), S = () => {
		x.resetFields(Object.keys(m)), x.resetFields(), v?.({}, x.getFieldsValue());
	}, C = () => {
		g?.();
	}, w = (e, t) => {
		v?.(e, t);
	};
	return Object.values(x.getFieldsValue()).filter((e) => e != null && e !== "").length, i(y, () => ({
		form: x,
		reset: S,
		getValues: () => x.getFieldsValue(),
		setValues: (e) => x.setFieldsValue(e)
	})), /* @__PURE__ */ a("div", {
		className: u(n.wrapper, { [n.show]: d }),
		style: {
			width: d ? f : 0,
			height: p,
			...h?.wrapper
		},
		children: /* @__PURE__ */ o("div", {
			style: {
				width: f,
				...h?.container
			},
			className: n.container,
			children: [/* @__PURE__ */ o("div", {
				className: n.title,
				style: { ...h?.title },
				children: [/* @__PURE__ */ a("span", {
					style: {
						fontWeight: 500,
						color: "var(--ant-color-text-tertiary)"
					},
					children: b.formatMessage({ id: "common.filter.label" })
				}), /* @__PURE__ */ a(s, {
					size: "small",
					icon: /* @__PURE__ */ a(l, {}),
					onClick: C,
					type: "text",
					style: { color: "var(--ant-color-text-secondary)" },
					"aria-label": b.formatMessage({ id: "common.button.close" })
				})]
			}), /* @__PURE__ */ a(t, {
				maxHeight: p,
				styles: { wrapper: { paddingInline: 8 } },
				children: /* @__PURE__ */ a(c, {
					onValuesChange: w,
					initialValues: m,
					form: x,
					layout: "vertical",
					styles: {
						label: {
							lineHeight: 1,
							height: "auto",
							marginBottom: 8,
							fontWeight: 500
						},
						content: { minHeight: 0 },
						...h?.form
					},
					children: r
				})
			})]
		})
	});
});
//#endregion
export { d as default };
