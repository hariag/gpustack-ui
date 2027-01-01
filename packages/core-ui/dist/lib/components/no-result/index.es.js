import e from "lodash";
import { useMemo as t } from "react";
import { jsx as n, jsxs as r } from "react/jsx-runtime";
import { Button as i, ConfigProvider as a, Empty as o, Typography as s } from "antd";
import { PlusOutlined as c } from "@ant-design/icons";
import l from "styled-components";
//#region src/lib/components/no-result/index.tsx
var u = l(o)`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  margin-block: 60px 32px;
  .ant-empty-image {
    margin-bottom: 0;
    height: auto;
    line-height: 1;
    font-size: 42px;
    .anticon {
      /* Neutral, not the brand primary. This glyph is decoration — it names
         the empty noun and cannot be clicked — but at 42px it carried 293px2
         of fully-saturated primary against the 195px2 in the CTA text below
         it, so the inert thing outweighed the one action by 1.5x. 11 of the
         34 call sites that pass an image have no CTA at all, which left a
         42px brand-coloured glyph as the only saturated thing on the page
         with nothing to click.

         The hue also already means something on a bare glyph here: it is the
         table header's sorter-active state. (SectionHeader's icon is primary
         too, but contained in a colorPrimaryBg chip, which reads as a badge
         rather than a state.)

         colorIcon is antd's token for a non-interactive icon and resolves to
         the same value as colorTextTertiary: 3.35:1 light, 4.40:1 dark, both
         clear of WCAG 1.4.11's 3:1 for graphics. Not colorTextQuaternary —
         1.83 / 2.27 fails that bar and the glyph disappears. */
      color: var(--ant-color-icon);
    }
  }
  .ant-empty-footer {
    display: flex;
  }
`, d = l.div`
  margin-bottom: 16px;
  display: flex;
  justify-content: center;
  align-items: center;
`, f = l.div`
  margin-bottom: 8px;
  display: flex;
  justify-content: center;
  align-items: center;
`, p = { token: { controlHeightLG: 36 } }, m = l.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  justify-content: center;
  align-items: center;
`, h = (l) => {
	let { filters: h, noFoundText: g, loadend: _, loading: v, dataSource: y, buttonText: b, buttonIcon: x, onClick: S, minHeight: C } = l, w = t(() => {
		let t = e.omit(h, ["page", "perPage"]);
		return Object.values(t || {}).some((e) => Array.isArray(e) ? e.length > 0 : !!e);
	}, [h]), T = () => !b || !S ? null : /* @__PURE__ */ n(a, {
		theme: p,
		children: /* @__PURE__ */ n(i, {
			icon: x === void 0 ? /* @__PURE__ */ n(c, {}) : x,
			onClick: S,
			children: b
		})
	});
	if (v || !_ || y?.length) return /* @__PURE__ */ n("span", {});
	let E = /* @__PURE__ */ n(u, {
		style: C == null ? void 0 : { marginBlock: 0 },
		image: w ? /* @__PURE__ */ n(f, { children: o.PRESENTED_IMAGE_SIMPLE }) : /* @__PURE__ */ n(d, { children: l.image }),
		description: /* @__PURE__ */ r(m, { children: [!w && /* @__PURE__ */ n(s.Text, {
			style: {
				fontSize: "16px",
				fontWeight: 500
			},
			children: l.title
		}), /* @__PURE__ */ n(s.Text, {
			style: { color: "var(--ant-color-text-secondary)" },
			children: w ? g : l.subTitle
		})] }),
		children: !w && T()
	});
	return C == null ? E : /* @__PURE__ */ n("div", {
		style: {
			display: "flex",
			flexDirection: "column",
			justifyContent: "center",
			alignItems: "center",
			minHeight: C,
			paddingBottom: typeof C == "number" ? C / 6 : `calc(${C} / 6)`
		},
		children: E
	});
};
//#endregion
export { h as default };
