import "react";
import { Fragment as e, jsx as t } from "react/jsx-runtime";
import { Form as n } from "antd";
//#region src/lib/components/dynamic-form/index.tsx
var r = ({ schema: r, onSubmit: i }) => /* @__PURE__ */ t(e, { children: /* @__PURE__ */ t(n, {
	form: n.useFormInstance(),
	onFinish: (e) => {
		i(e);
	}
}) });
//#endregion
export { r as default };
