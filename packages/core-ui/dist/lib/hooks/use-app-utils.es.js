import e from "./useIntl.es.js";
import { message as t } from "antd";
//#region src/lib/hooks/use-app-utils.ts
var n = () => {
	let n = e(), [r, i] = t.useMessage();
	return {
		getRuleMessage: (e, t, r = !0) => {
			let i = r ? n.formatMessage({ id: t }) : t, a = Array.isArray(e) ? e : [e];
			return a.includes("select") && a.includes("input") ? n.formatMessage({ id: "common.form.rule.selectInput" }, { name: i }) : a.includes("input") ? n.formatMessage({ id: "common.form.rule.input" }, { name: i }) : n.formatMessage({ id: "common.form.rule.select" }, { name: i });
		},
		showSuccess: (e) => {
			r.success(e || n.formatMessage({ id: "common.message.success" }));
		}
	};
};
//#endregion
export { n as default };
