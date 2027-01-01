import e from "../../hooks/useIntl.es.js";
import { jsx as t } from "react/jsx-runtime";
import { Transfer as n } from "antd";
import { MoreOutlined as r } from "@ant-design/icons";
import i from "styled-components";
//#region src/lib/components/transfer/index.tsx
var a = i.div`
  .ant-transfer-section {
    width: 100%;
    height: 300px;
    .anticon-more {
      display: none;
    }
    .ant-input-outlined {
      height: 32px;
      padding-block: 4px;
      border-radius: 4px;
    }
  }
  .ant-transfer-actions {
    margin: 0 16px;
    gap: 12px;
    .ant-btn-icon-only {
      width: 32px;
      height: 32px;
      border-radius: 50%;
    }
  }
  .ant-transfer-list-content {
    &::-webkit-scrollbar {
      width: var(--scrollbar-size);
    }

    &::-webkit-scrollbar-thumb {
      background-color: transparent;
      border-radius: 4px;
    }

    &::-webkit-scrollbar-track {
      background-color: transparent;
    }

    &:hover {
      &::-webkit-scrollbar-thumb {
        background-color: var(--color-scrollbar-thumb);
        border-radius: 4px;
      }
    }
    .ant-transfer-list-content-item {
      &:hover {
        background-color: var(--ant-control-item-bg-hover);
      }
      &.ant-transfer-list-content-item-checked {
        background-color: unset;
        &:hover {
          background-color: var(--ant-control-item-bg-hover);
        }
      }
    }
  }
  .ant-pagination {
    justify-content: center;
  }
`, o = (i) => {
	let o = e(), s = (e) => e.selectedCount ? /* @__PURE__ */ t("span", {
		style: { color: "var(--ant-color-text-secondary)" },
		children: o.formatMessage({ id: "common.select.count" }, { count: e.selectedCount })
	}) : null;
	return /* @__PURE__ */ t(a, { children: /* @__PURE__ */ t(n, {
		...i,
		selectAllLabels: i.selectAllLabels || [s, s],
		selectionsIcon: /* @__PURE__ */ t(r, { style: {
			fontSize: 14,
			marginBottom: 3
		} })
	}) });
};
//#endregion
export { o as default };
