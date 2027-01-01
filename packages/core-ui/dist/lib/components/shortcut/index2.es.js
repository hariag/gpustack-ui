/* empty css         */
import e from "./keymap.es.js";
import t from "lodash";
import n from "react";
import { Fragment as r, jsx as i, jsxs as a } from "react/jsx-runtime";
import { Input as o, Table as s, Tag as c } from "antd";
import { SearchOutlined as l } from "@ant-design/icons";
//#region src/lib/components/shortcut/index.tsx
var u = ({ intl: u }) => {
	let [d, f] = n.useState(e), p = [
		{
			title: "Scope",
			dataIndex: "scope",
			key: "scope",
			width: 160
		},
		{
			title: "Action",
			dataIndex: "command",
			key: "command",
			render: (e, t) => /* @__PURE__ */ i("span", { children: u.formatMessage({ id: e }) })
		},
		{
			title: "Keybinding",
			dataIndex: "keybinding",
			key: "keybinding",
			width: 180,
			render: (e, t) => /* @__PURE__ */ i(c, { children: t.keybinding })
		}
	], m = t.debounce((n) => {
		let r = n.target.value;
		f(t.filter(e, (e) => e.command.toLowerCase().includes(r.toLowerCase()) || e.scope.toLowerCase().includes(r.toLowerCase())));
	}, 300);
	return /* @__PURE__ */ a("div", {
		className: "short-cuts",
		children: [
			/* @__PURE__ */ i("h3", {
				style: {
					marginBottom: 20,
					fontWeight: "var(--font-weight-semibold)"
				},
				children: u.formatMessage({ id: "shortcuts.title" })
			}),
			/* @__PURE__ */ i(o, {
				allowClear: !0,
				placeholder: u.formatMessage({ id: "shortcuts.search.placeholder" }),
				style: { marginBottom: 16 },
				onChange: m,
				prefix: /* @__PURE__ */ i(r, { children: /* @__PURE__ */ i(l, { style: {
					fontSize: "16px",
					color: "var(--ant-color-text-quaternary)"
				} }) })
			}),
			/* @__PURE__ */ i(s, {
				rowKey: (e) => e.command,
				columns: p,
				dataSource: d,
				pagination: !1,
				scroll: { y: 450 }
			})
		]
	});
};
//#endregion
export { u as default };
