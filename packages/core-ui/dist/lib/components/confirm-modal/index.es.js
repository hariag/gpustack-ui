import e from "../../hooks/useIntl.es.js";
import t from "../../hooks/use-body-scroll.es.js";
import { forwardRef as n, useImperativeHandle as r, useState as i } from "react";
import { jsx as a, jsxs as o } from "react/jsx-runtime";
import { Button as s, Checkbox as c, ConfigProvider as l, Modal as u, Space as d, Tooltip as f, message as p, theme as m } from "antd";
import { ExclamationCircleFilled as h } from "@ant-design/icons";
import { createStyles as g } from "antd-style";
//#region src/lib/components/confirm-modal/index.tsx
var _ = g(({ css: e }) => ({
	"confirm-modal-content": e`
    display: flex;
    font-size: var(--font-size-base);
    /* The semantic warning colour, NOT --color-status-warning-text.
       That step is solved for 12px TEXT sitting on the warning TINT; this is a
       28px filled GRAPHIC on the modal's own surface, so the step was tuned for
       neither the size, the role, nor the background — it rendered a muddy
       #ad4e00 at 5.43:1 where a warning glyph wants to be vivid.
       It also disagreed with the rest of this very component, which already
       themes its buttons from token.colorWarning.
       3:1 does not bind here: the icon sits beside a title that states the
       action in words, so it reinforces rather than carries. Same call as
       StatusDot. */
    .anticon {
      font-size: 28px;
      margin-right: 12px;
      color: var(--ant-color-warning);
    }
    .title {
      display: flex;
      align-items: center;
      font-weight: var(--font-weight-medium);
      font-size: var(--font-size-large);
    }
  `,
	content: e`
    padding-top: 20px;
    color: var(--ant-color-text-secondary);
    white-space: pre-line;
    word-break: normal;
    overflow-wrap: break-word;
    hyphens: auto;
    > span {
      color: var(--ant-color-text);
      display: flex;
      margin-top: 16px;
      background-color: var(--ant-color-fill-tertiary);
      padding: 8px 12px;
      border-radius: var(--ant-border-radius);
    }
  `,
	checkboxWrapper: e`
    margin-top: 20px;
    display: flex;
    justify-content: flex-start;
    align-items: center;
    .check-text {
      font-weight: 500;
      width: 100%;
    }
  `
})), v = (g) => n((n, v) => {
	let y = e(), { styles: b } = _(), { token: x } = m.useToken(), { saveScrollHeight: S, restoreScrollHeight: C } = t(), [w, T] = i(!1), [E, D] = i({ checked: !1 }), [O, k] = i(!1), [A, j] = i({}), M = (e) => {
		S(), j({
			...e,
			showSuccess: e.showSuccess ?? g.showSuccess,
			okButtonProps: {
				danger: g.danger,
				...e.okButtonProps
			}
		}), D({ checked: e.checkConfig?.defautlChecked || !1 }), T(!0);
	}, N = () => {
		T(!1), C();
	}, P = () => {
		T(!1), A.onCancel?.(), C();
	}, F = async () => {
		try {
			k(!0);
			let e = await A.onOk?.(), t = !Array.isArray(e) || e.every((e) => e?.status === "fulfilled");
			A.showSuccess && t && p.success(y.formatMessage({ id: "common.message.success" }));
		} catch {} finally {
			T(!1), k(!1), C();
		}
	};
	return r(v, () => ({
		show: M,
		hide: N,
		configuration: E
	})), /* @__PURE__ */ o(u, {
		style: { top: "20%" },
		open: w,
		onOk: F,
		onCancel: P,
		destroyOnHidden: !1,
		closeIcon: !1,
		mask: { closable: !1 },
		keyboard: !1,
		width: 460,
		styles: {
			container: { borderRadius: "var(--border-radius-modal)" },
			footer: { marginTop: "20px" }
		},
		footer: /* @__PURE__ */ o(d, {
			size: 16,
			children: [A.showCancel !== !1 && /* @__PURE__ */ a(s, {
				style: { minWidth: 88 },
				...A.cancelButtonProps,
				onClick: P,
				children: A.cancelText ? y.formatMessage({ id: A.cancelText }) : y.formatMessage({ id: "common.button.cancel" })
			}), A.showOk !== !1 && /* @__PURE__ */ a(s, {
				type: "primary",
				style: { minWidth: 88 },
				...A.okButtonProps,
				onClick: F,
				loading: O,
				children: A.okText ? y.formatMessage({ id: A.okText }) : y.formatMessage({ id: g.okText })
			})]
		}),
		children: [
			/* @__PURE__ */ a("div", {
				className: b["confirm-modal-content"],
				children: /* @__PURE__ */ o("span", {
					className: "title",
					children: [/* @__PURE__ */ a(h, {}), /* @__PURE__ */ a("span", { children: A.title ? y.formatMessage({ id: A.title }) : y.formatMessage({ id: g.title }) })]
				})
			}),
			/* @__PURE__ */ a("div", {
				className: b.content,
				dangerouslySetInnerHTML: { __html: A.content ? y.formatMessage({ id: A.operation || "" }, {
					type: y.formatMessage({ id: A.content }),
					name: A.name
				}) : "" }
			}),
			A.checkConfig && /* @__PURE__ */ a("div", {
				className: b.checkboxWrapper,
				children: /* @__PURE__ */ a(l, {
					theme: { components: { Checkbox: {
						colorPrimary: x.colorWarning,
						colorPrimaryHover: x.colorWarningHover,
						colorPrimaryBorder: x.colorWarningBorder,
						colorWhite: x.colorText
					} } },
					children: (() => {
						let e = /* @__PURE__ */ a(c, {
							checked: E.checked,
							disabled: A.checkConfig.disabled,
							onChange: (e) => {
								A.checkConfig?.disabled || D({ checked: e.target.checked });
							},
							children: /* @__PURE__ */ a("span", {
								className: "check-text",
								children: y.formatMessage({ id: A.checkConfig?.checkText })
							})
						});
						return A.checkConfig.tooltip ? /* @__PURE__ */ a(f, {
							title: y.formatMessage({ id: A.checkConfig.tooltip }),
							children: /* @__PURE__ */ a("span", {
								style: { display: "inline-flex" },
								children: e
							})
						}) : e;
					})()
				})
			}),
			A.tips && /* @__PURE__ */ a("div", {
				className: b.checkboxWrapper,
				children: /* @__PURE__ */ a("span", {
					className: "check-text",
					children: A.tips
				})
			})
		]
	});
}), y = v({
	title: "common.button.confirm",
	okText: "common.button.confirm",
	danger: !1,
	showSuccess: !1
});
//#endregion
export { v as createConfirmModal, y as default };
