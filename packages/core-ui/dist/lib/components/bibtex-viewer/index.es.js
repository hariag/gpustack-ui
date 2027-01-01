import "react";
import { jsx as e, jsxs as t } from "react/jsx-runtime";
import { Typography as n } from "antd";
import r from "@orcid/bibtex-parse-js";
//#region src/lib/components/bibtex-viewer/index.tsx
var i = ({ data: i }) => i ? /* @__PURE__ */ e("ol", { children: r.toJSON(i).map((e, r) => /* @__PURE__ */ t("li", {
	style: { lineHeight: 2 },
	children: [
		/* @__PURE__ */ t(n.Link, {
			href: e.entryTags?.url,
			target: "_blank",
			children: [
				e.entryTags?.title,
				".",
				" "
			]
		}),
		/* @__PURE__ */ t(n.Text, { children: [e.entryTags?.author, ". "] }),
		/* @__PURE__ */ t(n.Text, { children: [
			"[",
			e.entryTags?.year,
			"] "
		] }),
		e.entryTags?.journal && /* @__PURE__ */ t(n.Text, { children: [
			".(",
			e.entryTags?.journal,
			")"
		] })
	]
}, r)) }) : null;
//#endregion
export { i as default };
