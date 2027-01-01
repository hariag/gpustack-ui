import e from "./cell-content.es.js";
import "react";
import { jsx as t } from "react/jsx-runtime";
import n from "classnames";
import r from "styled-components";
//#region src/lib/components/table/components/table-cell.tsx
var i = r.div`
  padding: var(--ant-table-cell-padding-block)
    var(--ant-table-cell-padding-inline);
  display: flex;
  align-items: center;
  justify-content: flex-start;
  min-height: var(--seal-table-row-min-height, 52px);
  word-break: break-word;
  min-width: 20px;
  overflow: hidden;
  color: var(--ant-color-text-secondary);
  font-variant-numeric: tabular-nums;

  &.cell-mono {
    font-family: var(
      --ant-font-family-code,
      ui-monospace,
      SFMono-Regular,
      Menlo,
      Monaco,
      Consolas,
      monospace
    );
  }

  &.left {
    justify-content: flex-start;
  }

  &.right {
    justify-content: flex-end;
  }

  &.center {
    justify-content: center;
  }
`, a = (r) => {
	let { dataIndex: a, render: o, align: s, editable: c, dataField: l, mono: u } = r;
	return /* @__PURE__ */ t(i, {
		className: n("cell", {
			left: s === "left",
			center: s === "center",
			right: s === "right",
			"cell-mono": !!u
		}),
		children: /* @__PURE__ */ t(e, {
			dataIndex: l || a,
			render: o,
			editable: c
		})
	});
};
//#endregion
export { a as default };
