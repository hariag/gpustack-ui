import e from "./useIntl.es.js";
import t from "./use-download-stream.es.js";
import { jsx as n } from "react/jsx-runtime";
import { Progress as r, notification as i } from "antd";
import a from "dayjs";
//#region src/lib/hooks/use-download-logs.tsx
var o = (e) => /* @__PURE__ */ n("div", {
	style: {
		width: 280,
		textOverflow: "ellipsis",
		whiteSpace: "nowrap",
		overflow: "hidden"
	},
	children: e
}), s = (e) => `${e}_${a().format("YYYY-MM-DD_HH-mm-ss")}.txt`, c = () => {
	let { downloadStream: a } = t(), c = e(), [l, u] = i.useNotification({ stack: { threshold: 1 } }), d = (e) => {
		l.open({
			duration: e.duration,
			message: o(e.filename),
			key: e.filename,
			closeIcon: /* @__PURE__ */ n("span", { children: c.formatMessage({ id: "common.button.cancel" }) }),
			description: /* @__PURE__ */ n(r, {
				percent: e.percent,
				size: "small"
			}),
			onClose() {
				e.chunkRequestRef?.current?.abort(), i.destroy?.(e.filename);
			}
		});
	};
	return {
		onDownloadLog: async (e) => {
			a({
				url: e.url,
				filename: s(e.name),
				downloadNotification: d
			});
		},
		contextHolder: u
	};
};
//#endregion
export { c as default };
