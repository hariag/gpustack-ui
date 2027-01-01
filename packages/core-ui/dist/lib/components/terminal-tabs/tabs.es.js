import e from "../../hooks/useIntl.es.js";
import t from "./resize-panel.es.js";
import n from "../x-terminal/index.es.js";
import { throttle as r } from "lodash";
import i, { useEffect as a, useMemo as o, useState as s } from "react";
import { jsx as c } from "react/jsx-runtime";
import { Button as l, Tabs as u } from "antd";
import { CloseOutlined as d } from "@ant-design/icons";
import f from "styled-components";
//#region src/lib/components/terminal-tabs/tabs.tsx
var p = f.div`
  .ant-tabs {
    .ant-tabs-tab {
      positon: relative;
      &::after {
        content: '';
        position: absolute;
        right: 0;
        top: 50%;
        transform: translateY(-50%);
        width: 1px;
        border-right: 1px solid var(--ant-color-split);
        height: 20px;
      }
    }
  }
  .ant-tabs-nav {
    .ant-tabs-tab {
      border: none;
      background-color: transparent;

      .ant-tabs-tab-remove .anticon-close {
        // display: none;
        height: 0;
        overflow: hidden;
        transition: all 0.3s;
      }

      &::before {
        display: none;
        content: '';
        left: 5px;
        top: 5px;
        bottom: 5px;
        right: 5px;
        position: absolute;
        border-radius: 4px;
        background-color: var(--ant-color-fill-tertiary);
      }

      &:hover {
        &::before {
          display: block;
        }
        .ant-tabs-tab-remove .anticon-close {
          // display: inline-block;
          height: auto;
        }
      }
    }

    .ant-tabs-tab:not(.ant-tabs-tab-active) {
      color: var(--ant-color-text-secondary);
    }

    .ant-tabs-tab-active {
      background-color: var(--ant-color-bg-elevated);
      color: var(--ant-color-text);
    }
  }
`, m = ({ terminals: f, currentActive: m, onClose: h }) => {
	let g = e(), [_, v] = s(m || f[0]?.url || ""), [y, b] = s(300), x = i.useRef(null), S = o(() => f.map((e) => ({
		key: e.url,
		label: e.name,
		children: /* @__PURE__ */ c(n, {
			height: y,
			url: e.url
		})
	})), [f, y]), C = r(() => {
		let e = x.current?.container?.state?.height;
		console.log("newHeight", e), b(e - 43);
	}, 200);
	return a(() => {
		m && v(m);
	}, [m]), /* @__PURE__ */ c(t, {
		onReSize: C,
		ref: x,
		children: /* @__PURE__ */ c(p, { children: /* @__PURE__ */ c(u, {
			type: "editable-card",
			hideAdd: !0,
			activeKey: _,
			onChange: v,
			tabBarStyle: { marginBottom: 0 },
			items: S,
			tabBarExtraContent: { right: /* @__PURE__ */ c(l, {
				icon: /* @__PURE__ */ c(d, {}),
				type: "text",
				size: "small",
				style: { marginRight: 8 },
				onClick: h,
				"aria-label": g.formatMessage({ id: "common.button.close" })
			}) }
		}) })
	});
};
//#endregion
export { m as default };
