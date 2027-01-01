import e from "../icon-font/index.es.js";
import "react";
import { jsx as t } from "react/jsx-runtime";
import { Breadcrumb as n } from "antd";
import r from "styled-components";
//#region src/lib/components/page-breadcrumb/index.tsx
var i = r(n)`
  .ant-breadcrumb-link {
    font-size: 16px;
    font-weight: 500;
    a {
      background: unset;
    }
    a:hover {
      background: unset;
    }
  }
  .ant-breadcrumb-separator {
    display: flex;
    align-items: center;
  }
`, a = ({ items: n }) => /* @__PURE__ */ t(i, {
	separator: /* @__PURE__ */ t(e, {
		type: "icon-down2",
		rotate: -90
	}),
	items: n
});
//#endregion
export { a as default };
