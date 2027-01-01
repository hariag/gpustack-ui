import e from "../../hooks/useCoreUIContext.es.js";
import t from "../../hooks/useIntl.es.js";
import n from "../overlay-scroller/index.es.js";
import r, { useEffect as i } from "react";
import { Fragment as a, jsx as o, jsxs as s } from "react/jsx-runtime";
import { Button as c, Checkbox as l, Col as u, Popover as d, Row as f, Tooltip as p } from "antd";
import { SettingOutlined as m } from "@ant-design/icons";
import h from "styled-components";
//#region src/lib/components/column-settings/index.tsx
var g = h.div`
  padding: 8px 12px;
  padding-right: 4px;
  .title {
    font-weight: 500;
    margin-bottom: 12px;
  }
  .btn-wrapper {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-top: 12px;
  }
  .buttons {
    display: flex;
    gap: 8px;
    justify-content: flex-end;
  }
`, _ = h.div`
  font-weight: 500;
  margin-bottom: 8px;
  margin-top: 4px;
`, v = h.span`
  color: var(--ant-color-text-secondary);
  > span {
    display: flex;
    align-items: center;
    gap: 4px;
    color: var(--ant-color-text-secondary);
    .sub-title {
      display: none;
    }
  }
`, y = (h) => {
	let y = t(), { localStore: b } = e(), { readColumnSettings: x, writeColumnSettings: S } = b || {}, { tableName: C, contentHeight: w, width: T = 420, columns: E, selectedColumns: D, defaultSelectedColumns: O, grouped: k, onReset: A, onChange: j, fixedColumns: M } = h, [N, P] = r.useState(!1), [F, I] = r.useState(O || []);
	r.useEffect(() => {
		N && I(D ?? O ?? []);
	}, [
		N,
		D,
		O
	]);
	let L = () => {
		P(!N);
	}, R = (e) => {
		I(e);
	};
	return i(() => {
		(async () => {
			let e = await x?.(C);
			e && e.length > 0 ? (I(e), j?.(e)) : I(O || []);
		})();
	}, []), /* @__PURE__ */ o(d, {
		open: N,
		onOpenChange: (e) => {
			P(e);
		},
		trigger: "click",
		arrow: !1,
		placement: "bottomRight",
		content: /* @__PURE__ */ s(g, { children: [
			!k && /* @__PURE__ */ o("div", {
				className: "title",
				children: y.formatMessage({ id: "benchmark.table.columnSettings" })
			}),
			/* @__PURE__ */ o(n, {
				maxHeight: w,
				styles: { wrapper: { paddingInlineStart: 0 } },
				children: /* @__PURE__ */ o(l.Group, {
					value: F,
					onChange: R,
					children: /* @__PURE__ */ o(a, { children: k ? E.map((e, t) => /* @__PURE__ */ s("div", { children: [/* @__PURE__ */ o(_, { children: e.title }), /* @__PURE__ */ o(f, { children: e.children?.map((e) => /* @__PURE__ */ o(u, {
						span: 12,
						children: /* @__PURE__ */ o(l, {
							disabled: M?.includes(e.dataIndex || ""),
							value: e.dataIndex,
							style: { marginBottom: 8 },
							children: /* @__PURE__ */ o(v, { children: e.title })
						})
					}, e.dataIndex)) })] }, t)) : /* @__PURE__ */ o(f, { children: E.map((e) => /* @__PURE__ */ o(u, {
						span: 12,
						children: /* @__PURE__ */ o(l, {
							disabled: M?.includes(e.dataIndex || ""),
							value: e.dataIndex,
							style: { marginBottom: 8 },
							children: /* @__PURE__ */ o(v, { children: e.title })
						})
					}, e.dataIndex)) }) })
				})
			}),
			/* @__PURE__ */ s("div", {
				className: "btn-wrapper",
				children: [/* @__PURE__ */ o(c, {
					size: "middle",
					onClick: () => {
						let e = O ?? [];
						S?.(C, e), j?.(e), I(e), A?.();
					},
					children: y.formatMessage({ id: "common.button.resetdefault" })
				}), /* @__PURE__ */ s("div", {
					className: "buttons",
					children: [/* @__PURE__ */ o(c, {
						size: "middle",
						type: "primary",
						onClick: () => {
							if (k) {
								let e = [];
								E.forEach((t) => {
									t.children?.forEach((t) => {
										t.dataIndex && e.push(t.dataIndex);
									});
								}), R(e);
							} else R(E.map((e) => e.dataIndex).filter((e) => !!e));
						},
						children: y.formatMessage({ id: "common.checkbox.all" })
					}), /* @__PURE__ */ o(c, {
						size: "middle",
						type: "primary",
						onClick: () => {
							P(!1), S?.(C, F), j?.(F);
						},
						children: y.formatMessage({ id: "common.button.save" })
					})]
				})]
			})
		] }),
		styles: { root: { width: T } },
		children: /* @__PURE__ */ o(p, {
			title: y.formatMessage({ id: "benchmark.table.columnSettings" }),
			children: /* @__PURE__ */ o(c, {
				onClick: L,
				icon: /* @__PURE__ */ o(m, {}),
				"aria-label": y.formatMessage({ id: "benchmark.table.columnSettings" })
			})
		})
	});
};
//#endregion
export { y as default };
